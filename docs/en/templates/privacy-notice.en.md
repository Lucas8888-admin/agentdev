# Template: Privacy Notice

> Chinese original: [../../templates/privacy-notice.md](../../templates/privacy-notice.md).

A privacy notice is the public answer to five questions: what do you collect, why, for how long,
who else sees it, and how does a person exercise their rights. Two versions are needed, because the
two delivery models are not the same thing — a hosted SaaS collects data, and a self-hosted product
usually does not.

Write the SaaS version for end users of your service, not for their lawyers. Write the self-hosted
version for the administrator who installed your software and needs to know that the data never
leaves their infrastructure.

Both versions are forms: replace every blank with a fact you can point at in the product. Anything
you list but do not actually collect becomes an obligation you volunteered for.

## 0. Which version do you publish?

| How the software reaches users | Version to publish |
|---|---|
| You host it and customers log in to your service | A only |
| Customers deploy it themselves and you never see their data | B only |
| You offer both a hosted service and a downloadable product | A and B, as two separate documents with separate effective dates |

Publishing A for a self-hosted product is the most common mistake: it tells users you are the
controller of data you never receive.

## A. Hosted SaaS version

### A1. Opening

> This notice explains how ________________ (product, version ________________) handles personal
> data. Effective ________________; previous version ________________.
>
> Data controller: ________________. Contact: ________________.

### A2. What we collect

| Category | Fields | Source | Required | Purpose |
|---|---|---|---|---|
| Account | ________________ | User input / SSO | Required | Identification and sign-in |
| Usage records | ________________ | Collected automatically | Required / optional | Security auditing, debugging |
| Device and network | ________________ | Collected automatically | Required | Session security, abuse prevention |
| Payment | ________________ | User input / payment provider | Required when paid | Billing |
| Support conversations | ________________ | Submitted by the user | Optional | Customer support |
| Telemetry | ________________ | Reported by the client | **Optional, off by default** | Product improvement |

> List only what you truly collect. A category you describe but do not collect is a promise you
> just made.

### A3. What we do not collect

An explicit negative list is more persuasive than the positive one:

- No address book, SMS, or call log access
- No device identifiers unrelated to product function
- No clipboard reads without the user acting
- No use of customer data to train models
- No sale of personal data to anyone

### A4. Legal bases

| Purpose | Basis |
|---|---|
| Delivering the contracted service | Performance of a contract |
| Security auditing and abuse prevention | Contract performance plus legitimate interest |
| Product-improvement telemetry | **Separate consent** (off by default) |
| Marketing email | Separate consent, revocable at any time |
| Statutory obligations (tax, regulatory) | Legal obligation |

### A5. Retention

| Data category | Retention | Afterwards |
|---|---|---|
| Account data | Life of the account plus ________________ | Deleted / anonymized |
| Usage logs | ________________ | Deleted |
| Backups | ________________ (rolling) | Overwritten automatically |
| Billing records | ________________ (statutory period) | Archived, then deleted |
| Support tickets | ________________ | Deleted |

### A6. Sharing and processors

| Recipient type | Name | Data shared | Purpose | Location |
|---|---|---|---|---|
| Cloud infrastructure | ________________ | All hosted data | Running the service | ________________ |
| Email delivery | ________________ | Email address | Notifications | ________________ |
| Payment provider | ________________ | Payment data | Collecting payment | ________________ |
| Monitoring / logging | ________________ | Redacted logs | Availability and debugging | ________________ |

No other third party receives personal data, except where the law compels it — and then we tell you
in advance wherever we are permitted to.

### A7. International transfers

- Transfer outside the origin country: yes / no
- Recipients and regions: ________________
- Legal mechanism: ________________
- How to learn more: ________________

### A8. Your rights

| Right | How to exercise it | Our response time |
|---|---|---|
| Access and copy | ________________ | ________________ |
| Correction and completion | ________________ | ________________ |
| Deletion | ________________ | ________________ |
| Withdrawal of consent | ________________ | ________________ |
| Portability | ________________ | ________________ |
| Explanation of automated decisions | ________________ | ________________ |
| Account closure | ________________ | ________________ |

Exercising these rights is free. We may verify your identity, but we will not ask for more than is
necessary to do so.

### A9. Security

- Encryption in transit: ________________
- Encryption at rest: ________________
- Access control: ________________
- Incident notification: if a security incident affects your rights, we notify you as the law
  requires, describing what happened, what it may mean for you, what we have done, and what you can
  do.

### A10. Minors

The service is not intended for anyone under ________________. If we learn we have collected such
data, contact ________________ and we will delete it.

### A11. Changes

We post updates at ________________ and announce material changes through ________________. Data
collected before a change continues to be governed by the notice in force when it was collected,
unless you agree otherwise.

```text
Change notice — <product> privacy notice, <version>

What changes:      <one or two sentences>
Effective date:    <date>
What it means for you: <optional action, or "no action required">
Full text:         <link>
```

## B. Self-hosted version (short form)

> This product is software you deploy yourself. **The organization running the instance is the data
> controller, not the software author.**
>
> - The author does not receive, store, or access any data in your deployment.
> - No telemetry is enabled by default. If enabled, it reports ________________, and can be turned
>   off at ________________.
> - All data in your instance is controlled by the deploying organization. Questions about its
>   handling go to them: ________________.
> - If author-provided support requires access to your data, we obtain written authorization first.

```ini
; default configuration, shipped with the software
[telemetry]
enabled  = false
endpoint = ________________
opt_out  = ________________
```

## Pre-publication checklist

- [ ] Every collection item can be traced to a place in the product (form, event, log line)
- [ ] No "we may collect" hedges anywhere
- [ ] Telemetry is off by default and the switch is documented in plain sight
- [ ] Retention periods match the implementation (database TTL, log rotation, backup cycle)
- [ ] The third-party list includes the monitoring and email services actually in use
- [ ] Someone really answers the rights channel — tested once end to end
- [ ] The self-hosted version states plainly that the author is not the controller, so users do not
      file complaints against the wrong party
