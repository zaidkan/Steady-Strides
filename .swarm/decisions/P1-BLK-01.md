# List role validation

P1-BLK-01 and design §1.4 require an explicit `role="list"` on both list components. At `71c680d`, `.html-validate.json` extends the recommended rules with no exception, and an isolated check reported `no-redundant-role: Redundant role "list" on <ul>`. The two components currently appear only in the development gallery. The conflict reaches `npm run lint` once the live Home and Approach pages use them.

Option A assigns the Integrator a narrow validator exception for these declarations. Option B authorizes a documented inline exception for `no-redundant-role` at the required declarations within the owned components. Option B preserves all other recommended checks without changing shared configuration.

Resolved. The dispatcher approved option B. Each list uses the installed validator's `html-validate-disable-next` directive for `no-redundant-role` at its required `<ul>` declaration. The shared validation rule stays enabled.
