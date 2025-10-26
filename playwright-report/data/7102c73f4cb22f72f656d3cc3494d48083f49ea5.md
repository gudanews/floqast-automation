# Page snapshot

```yaml
- generic [ref=e1]:
  - heading "Create User" [level=1] [ref=e2]
  - generic [ref=e3]:
    - text: Name
    - textbox "Full name" [ref=e4]
    - text: Email
    - textbox "Email address" [ref=e5]
    - text: Account Type
    - combobox [ref=e6]:
      - option "Select type" [selected]
      - option "Premium"
      - option "Regular"
    - button "Create" [active] [ref=e7]
    - paragraph [ref=e8]: User [123] is created
```