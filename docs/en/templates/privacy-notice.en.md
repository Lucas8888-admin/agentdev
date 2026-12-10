# Template: Privacy Notice

> Chinese original: [../../templates/privacy-notice.md](../../templates/privacy-notice.md).

A privacy notice is the public answer to five questions: what data is collected, for what purpose,
for how long, to whom it is disclosed, and how a data subject exercises the corresponding rights.
Two versions are required, because the two delivery models are not the same: a hosted SaaS collects
data, whereas a self-hosted product usually does not.

The SaaS version is written for end users of the service, not for their legal advisers. The
self-hosted version is written for the administrator who installed the software and requires
confirmation that the data never leaves the operator's infrastructure.

Both versions are forms: every blank is replaced with a fact that can be identified in the product.
Any item that is listed but not actually collected becomes an obligation voluntarily assumed.

## 0. Version selection

| How the software reaches users | Version to publish |
|---|---|
| Hosted by the supplier; customers log in | A only |
| Deployed by the customer; the supplier never receives the data | B only |
| Both a hosted service and a downloadable product | A and B, as two separate documents with separate effective dates |

Publishing version A for a self-hosted product is the most common error: it identifies the supplier
as the controller of data that it never receives.

## A. Hosted SaaS version

### A1. Opening

> This notice explains how ________________ (product, version ________________) handles personal
> data. Effective ________________; previous version ________________.
>
> Data controller: ________________. Contact: ________________.

### A2. Data collected

| Category | Fields | Source | Required | Purpose |
|---|---|---|---|---|
| Account | ________________ | User input / SSO | Required | Identification and sign-in |
| Usage records | ________________ | Collected automatically | Required / optional | Security auditing, debugging |
| Device and network | ________________ | Collected automatically | Required | Session security, abuse prevention |
| Payment | ________________ | User input / payment provider | Required when paid | Billing |
| Support conversations | ________________ | Submitted by the user | Optional | Customer support |
| Telemetry | ________________ | Reported by the client | **Optional, off by default** | Product improvement |

> Only data actually collected shall be listed. A category that is described but not collected
> constitutes a binding undertaking.

### A3. Data not collected

An explicit negative list is more persuasive than the corresponding positive list:

- No address book, SMS, or call log access
- No device identifiers unrelated to product function
- No clipboard access without a user-initiated action
- No use of customer data to train models
- No sale of personal data to any third party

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

No other third party receives personal data, except where compelled by law; in such cases advance
notice is given to data subjects wherever legally permitted.

### A7. International transfers

- Transfer outside the origin country: yes / no
- Recipients and regions: ________________
- Legal mechanism: ________________
- Further information: ________________

### A8. Rights of data subjects

| Right | How to exercise it | Our response time |
|---|---|---|
| Access and copy | ________________ | ________________ |
| Correction and completion | ________________ | ________________ |
| Deletion | ________________ | ________________ |
| Withdrawal of consent | ________________ | ________________ |
| Portability | ________________ | ________________ |
| Explanation of automated decisions | ________________ | ________________ |
| Account closure | ________________ | ________________ |

Exercise of these rights is free of charge. Identity verification may be required, limited to what
is necessary for that purpose.

### A9. Security

- Encryption in transit: ________________
- Encryption at rest: ________________
- Access control: ________________
- Incident notification: where a security incident affects the rights of a data subject,
  notification is given as required by law, describing the event, its possible implications, the
  measures taken, and the steps the data subject may take.

### A10. Minors

The service is not intended for persons under ________________. Where it is established that such
data has been collected, the contact address is ________________ and the data will be deleted.

### A11. Changes

Updates are published at ________________ and material changes are announced through
________________. Data collected before a change remains governed by the notice in force when it was
collected, unless otherwise agreed by the data subject.

```text
Change notice — <product> privacy notice, <version>

What changes:      <one or two sentences>
Effective date:    <date>
Effect on recipients: <optional action, or "no action required">
Full text:         <link>
```

## B. Self-hosted version (short form)

> This product is software deployed by the customer. **The organization operating the instance is
> the data controller, not the software author.**
>
> - The author does not receive, store, or access any data in the deployment.
> - No telemetry is enabled by default. Where enabled, it reports ________________ and can be
>   disabled at ________________.
> - All data in the instance is controlled by the deploying organization. Enquiries regarding its
>   handling are directed to that organization: ________________.
> - Where author-provided support requires access to customer data, written authorization is
>   obtained first.

```ini
; default configuration, shipped with the software
[telemetry]
enabled  = false
endpoint = ________________
opt_out  = ________________
```

## Pre-publication checklist

- [ ] Every collection item can be traced to a place in the product (form, event, log line)
- [ ] No "we may collect" hedging language appears anywhere
- [ ] Telemetry is off by default and the switch is documented in a prominent location
- [ ] Retention periods match the implementation (database TTL, log rotation, backup cycle)
- [ ] The third-party list includes the monitoring and email services actually in use
- [ ] The rights channel is actively answered and has been tested once end to end
- [ ] The self-hosted version states explicitly that the author is not the controller, so that
      users do not direct complaints to the wrong party
