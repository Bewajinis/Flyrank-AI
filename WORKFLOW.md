\# WORKFLOW.md — Client Details Form (Quick Invoice)



\## Round 1: Vague Prompt

The prompt "Build a client details form with validation" gave Claude Code 

no context about the project's tech stack or file structure. The result 

was a standalone HTML file with inline JavaScript validation, not a React 

component — it defaulted to the simplest possible interpretation since it 

had nothing to anchor it to this specific codebase.



\## Round 2: Precise Prompt

The second prompt specified the stack (React), exact file location 

(src/components/ClientDetailsForm.jsx), field requirements, accessibility 

requirements, example input/output behavior, and a verification step 

asking for tests to be written and run. This produced ClientDetailsForm.jsx 

and ClientDetailsForm.test.jsx, correctly named to match React/Jest 

conventions, with all 6 tests passing on the first run.



\## Correctness

Round 1 handled validation informally with no guarantee of correct email 

or phone format checking, since nothing specific was requested. Round 2's 

correctness is backed by explicit automated tests: required-field 

validation, invalid email rejection, invalid phone rejection (while 

correctly accepting an empty optional phone field), and a correctly 

shaped submit payload.



\## Accessibility

Round 1 showed no evidence of considering labels or ARIA attributes — 

accessibility wasn't mentioned in the prompt, so nothing suggests it was 

addressed. Round 2 explicitly required associated <label> elements and 

aria-describedby links between inputs and their error messages, and this 

was confirmed working via a dedicated test.



\## Edge Cases

Round 2 explicitly tested edge cases: empty required fields on blur, 

malformed email addresses, malformed phone numbers, and the case where 

phone is left empty (which should be accepted since it's optional). 

Round 1 gave no indication these cases were considered at all.



\## Review Effort

Round 1 would require a full rewrite to be usable in this codebase — 

wrong file type, wrong location, and no accessibility or robust 

validation. Round 2 needed no manual fixes; all 6 tests passed without 

intervention.



\## AI Mistake Caught

Even with the precise prompt, an assumption had to be corrected outside 

the component itself: the project was initially assumed to be a standard 

Create React App, but `npm start` failed because react-scripts wasn't 

fully configured. This was a project-setup gap, not a bug in the 

component's logic, but it shows that even a detailed prompt doesn't 

verify every assumption about the environment it's running in.

