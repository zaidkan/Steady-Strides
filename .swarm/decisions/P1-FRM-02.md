# External provider form states

DECISION NEEDED: Must the Mailchimp and Buttondown forms reproduce all five inline Form states (idle, invalid, sending, success, error)?

Context: tasks.md P1-FRM-02 asks for "an equivalent `<form>` (mailchimp/buttondown) with the same states". Inline success and error states need an AJAX submit. The Mailchimp and Buttondown form endpoints return provider-hosted pages, so inline states would need provider-specific cross-origin handling.

Options: A) External providers use a native POST with provider-hosted responses (native validation, labels and privacy note kept), and Netlify keeps all 5 inline states. B) Build cross-origin AJAX adapters for each provider.

Resolution: The Dispatcher approved A. While `integrations.email.provider === 'netlify'` (the default), EmailSignup renders the shared `Form`, with all 5 states.
