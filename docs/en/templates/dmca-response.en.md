# Template: Platform Complaints

> Filing an infringement complaint with a code host, or responding to one.

## 1. As the rights holder: filing

### GitHub DMCA process

1. The submission form is at <https://github.com/contact/dmca>
2. The form is completed, or email is sent to copyright@github.com
3. All statutory elements are included

### Notice template

```
Subject: DMCA Takedown Notice: <repository URL>

1. Copyrighted work
   The infringed work: <project>, at <repository URL>, licensed AGPL-3.0.

2. Infringing material
   Repository: <URL>
   Files: <path list>
   Explanation: this repository contains code substantially identical to the work
   above and does not comply with AGPL-3.0 (no complete Corresponding Source
   provided / copyright notices removed).

3. Contact information
   Name: <name>
   Address: <address>
   Phone: <phone>
   Email: <email>

4. Good faith statement
   I have a good faith belief that use of the material described above is not
   authorized by the copyright owner, its agent, or the law.

5. Accuracy statement
   I declare, under penalty of perjury, that the information in this notice is
   accurate and that I am the copyright owner or authorized to act on the owner's
   behalf.

6. Signature
   <electronic or handwritten signature>

Date: <date>
```

### Before filing

- [ ] Confirmation that the code is used, with evidence
- [ ] Confirmation that direct contact was attempted first (platforms often require it)
- [ ] Confirmation that the ownership position is clear
- [ ] All statutory elements included
- [ ] Submission record and receipt retained

### Cautions

- **False complaints may create liability.**
- DMCA is a **takedown** mechanism, not a damages mechanism.
- A counter-notice may be filed by the other party, in which case litigation may be
  required to keep the content down.

## 2. As the accused party: response

```
Notice received
    ↓
Usually 1–3 business days to respond (platform rules vary)
    ↓
├─ Accept → remove the content
└─ Dispute → file a counter-notice
```

### Case A: Confirmed infringement

```
Subject: Re: DMCA Notice: <repository URL>

We have received the notice and taken the following action:

1. Removed <files/repository> on <date>;
2. Stopped the relevant distribution;
3. Added the complete Corresponding Source as required by AGPL-3.0: <URL>.

We had misunderstood the obligation and have revised our internal process.

<signature>
```

### Case B: No infringement

```
Subject: Counter-Notice: <repository URL>

1. Removed material
   <file paths>, removed on <date>.

2. My contact information
   Name: <name>
   Address: <address>
   Phone: <phone>
   Email: <email>

3. Statement
   I declare that I have a good faith belief the material was removed as a result
   of mistake or misidentification, for example:
   - the code was independently developed, with development records as evidence;
   - the code came from another source under a license permitting this use;
   - the complainant is not the copyright owner of the code.

   Evidence: <description>

4. Consent to jurisdiction
   I consent to the jurisdiction of <district> and will accept service of process
   from the complainant.

5. Signature
   <signature>

Date: <date>
```

### Consequences of a counter-notice

- The platform forwards it to the complainant.
- The complainant must file suit within **10–14 business days** or the content is restored.
- **Contact details of the signatory are shared with the complainant.**

**A counter-notice is not anonymous.** Careful consideration is required where contact is
not acceptable.

## 3. Other platforms

| Platform | Channel | Notes |
|---|---|---|
| GitHub | copyright@github.com | Clear process, relatively fast |
| GitLab | contact form | Similar to DMCA |
| npm / PyPI | respective abuse channels | Package-level takedown |
| Docker Hub | support channel | Image takedown |
| App stores | respective appeal portals | Ownership proof required |
| Cloud providers | respective abuse channels | Hosted services |

## 4. Beyond complaints

```
Direct contact → platform complaint → demand letter → litigation → injunction
```

**Limits of a platform complaint**: it removes hosted content only; it yields no
damages; it is ineffective against closed-source distribution, which cannot be
observed; and it is ineffective against SaaS, where the code is not hosted on the
platform.

**A platform complaint is usually the first step, not the solution.**

## 5. Avoiding complaints

| Practice | Effect |
|---|---|
| Fulfilment of AGPL obligations | Root-cause fix |
| Copyright notice preservation | Avoids notice-removal claims |
| Avoidance of name conflicts with open source projects | Avoids trademark claims |
| Independent-development records retained | Handles mistaken claims |
| Third-party code provenance recorded | Demonstrates compliance |
