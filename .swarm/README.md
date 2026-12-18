# Swarm decisions and change requests

Write `.swarm/decisions/<TASK-ID>.md` when brand, copy, medical or statistical content, a new component or dependency, or a contract change needs a decision:

```text
DECISION NEEDED: <one question>
Context: <file or requirement IDs>
Options: A) … B) … Recommended: A because …
Blocking: yes|no (if no, record what proceeded)
```

End the task with the same `DECISION NEEDED:` line. The Dispatcher answers and records `RESOLUTION (DN-xx): …` in `decisions/RESOLVED.md`.

Write `.swarm/requests/<TASK-ID>.md` for a change owned by another task:

```text
CHANGE REQUEST: <file> | <change> | <why> | blocking: yes/no
```

The Integrator routes requests to the owner. Continue against the current contract when the request is non-blocking. Only the Dispatcher can approve contract changes. The Integrator updates the phase branch and contract tag after approval.
