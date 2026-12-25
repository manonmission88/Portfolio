Reinforcement Learning (RL) is built around a simple idea: an agent learns to make better decisions by interacting with an environment and receiving feedback.

Unlike supervised learning, where a model learns from labeled data, RL learns through **states, actions, rewards, and consequences**. What makes it interesting is that the best immediate decision isn't always the one that produces the highest long-term reward.

While working through RL algorithms in PyTorch, I started noticing how this idea connects everything from basic Q-Learning to deep actor-critic methods.

## The Core Building Blocks

An RL problem is commonly modeled as a **Markov Decision Process (MDP)**.

The important terms are

- **State (s):** The current situation observed by the agent.
- **Action (a):** A decision the agent makes.
- **Reward (r):** Feedback from the environment.
- **Policy (π):** The strategy used to select actions.
- **Value Function V(s):** Expected future return from a state.
- **Q-Value Q(s,a):** Expected future return from taking an action in a state.
- **Discount Factor (γ):** Controls the importance of future rewards.

A key challenge is **exploration vs. exploitation**: deciding whether to try something new or choose an action that already seems promising.

## Q-Learning: Learning from Future Rewards

Q-Learning uses the Bellman update to improve its estimate of how valuable an action is.

\[
Q(s,a)\leftarrow Q(s,a)+\alpha
\left[r+\gamma\max_{a'}Q(s',a')-Q(s,a)\right]
\]

The interesting part is that the agent doesn't need to wait until an episode finishes. It can update its estimate using the immediate reward and the predicted value of the next state.

This is called **Temporal Difference (TD) learning**.

## DQN: Moving Beyond Q-Tables

For environments with large state spaces, maintaining a Q-table becomes impractical.

**Deep Q-Networks (DQN)** replace the table with a neural network that approximates action values.

In my DQN implementation, I used an epsilon-greedy policy to balance exploration and exploitation:

```python
def epsilon_greedy(self, state):
    probs = np.ones(self.env.action_space.n) * (
        self.options.epsilon / self.env.action_space.n
    )

    state = torch.as_tensor(state, dtype=torch.float32)

    with torch.no_grad():
        q_values = self.model(state)
        action = torch.argmax(q_values).item()

    probs[action] += 1.0 - self.options.epsilon

    return probs
```

The agent usually selects the action with the highest Q-value, but sometimes explores other possibilities.

DQN also introduces two important techniques: **experience replay**, which reuses previously collected transitions, and a **target network**, which keeps learning targets more stable.

### Updating the DQN Network

During training, the agent collects a transition, stores it in replay memory, and performs a minibatch update.

```python
self.memorize(state, action, reward, next_state, done)

self.replay()

self.n_steps += 1

if self.n_steps % self.options.update_target_estimator_every == 0:
    self.update_target_model()
```

The target network is synchronized periodically rather than after every gradient update. This helps reduce instability caused by constantly changing learning targets.

## REINFORCE: Learning a Policy Directly

While DQN learns action values, **REINFORCE** directly learns a stochastic policy.

Instead of predicting how good every action is, the network predicts probabilities of selecting different actions.

REINFORCE uses the policy gradient objective:

\[
L_{\text{policy}}=-A_t\log\pi_\theta(a_t\mid s_t)
\]

In vanilla REINFORCE, the advantage term can be replaced with the episode return \(G_t\). In my homework implementation, a learned baseline was used, giving:

\[
A_t=G_t-V(s_t)
\]

The loss was straightforward to implement:

```python
def pg_loss(self, advantage, prob):
    return -advantage * torch.log(prob)
```

The important difference is **when the model learns**.

REINFORCE collects the trajectory and performs one update after the episode:

```python
for _ in range(self.options.steps):
    action, prob, baseline = self.select_action(state)

    next_state, reward, done, _ = self.step(action)

    rewards.append(reward)
    action_probs.append(prob)
    baselines.append(baseline)

    state = next_state

    if done:
        break

if len(rewards) > 0:
    self.update_model(rewards, action_probs, baselines)
```

Because this method uses episode returns, it can have high variance. However, it provides a direct way to optimize the policy.

## A2C: Learning at Every Step

**Advantage Actor-Critic (A2C)** combines two components:

- The **actor** selects actions.
- The **critic** estimates how valuable a state is.

Unlike REINFORCE, an online actor-critic method can learn after each transition using a TD estimate of the advantage.

\[
A_t=r_t+\gamma V(s_{t+1})-V(s_t)
\]

In my implementation, the update was based on this advantage:

```python
with torch.no_grad():
    _, next_value = self.actor_critic(next_state)

if done:
    next_value = torch.zeros_like(next_value)

advantage = reward + self.options.gamma * next_value - value

self.update_actor_critic(advantage, prob, value)
```

This is the main difference I noticed when implementing both algorithms:

**REINFORCE waits until the episode ends, while online A2C updates after each environment step.**

A2C uses the critic's estimates to learn sooner, although imperfect value estimates can introduce bias.

## What About Soft Actor-Critic?

**Soft Actor-Critic (SAC)** builds on actor-critic learning by adding entropy to the objective.

Rather than maximizing only expected reward, SAC encourages a policy to remain sufficiently stochastic:

\[
J(\pi)=\mathbb{E}\left[
\sum_t\gamma^t
\left(r_t+\alpha H(\pi(\cdot\mid s_t))\right)
\right]
\]

This provides another approach to the exploration-exploitation problem.

SAC is also an off-policy method, meaning it can reuse previously collected experience during training.

## What I Took Away

Implementing these algorithms helped me understand that the major differences in RL are not just the neural network architectures, but also **what gets learned, what information is used, and when updates happen**.

DQN learns Q-values using replay memory. REINFORCE learns from completed episodes. A2C uses a critic to support step-by-step policy updates, while SAC introduces entropy to encourage exploration.

The underlying goal stays the same: learning to make decisions that produce better outcomes over time.
