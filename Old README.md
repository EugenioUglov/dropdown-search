This extension adds input fields to select elements on web pages. With this feature, you can type text into the input fields, and the most relevant option will be automatically selected from the dropdown menu.

It's especially useful for long lists where manual entry of values like your country, identifier, etc.

The extension uses a 4-level search logic to find the best match for your input:

* Exact word match
The extension first compares all words in your input with all words in the dropdown option. If a complete match is found, that option will be selected.
Example: If you type "Blue car" and the option is "Car blue", the option will be selected.
If no exact word match is found, the extension will move to the next level ->

* Most word matches
If no exact word match is found, the extension will choose the option that has the most matching words with your input.
Example: If you type "My country is Germany" and the dropdown has "Germany", it will select that option.
If there are still no matches, the extension will proceed to the next level ->

* All words included
If no word matches exactly, the extension will look for options that contain all of the words in your input.
Example: If you type "Brandenburgische 78 Germany", the option "Germany-Brandenburgische-78" will be selected.
If there is no match at this level, the extension will check the next level ->

* Any word match
If no match is found in the previous steps, the extension will choose an option where any of the words in your input appear.
Example: If you type "My country is Germany", the option "Germany-Brandenburgische-78" will be selected.



__________ VERSION FROM CHATGPT ____________

## Matching Logic
The extension uses a 4-level search algorithm to determine the best match:

### 1️⃣ Exact Word Match
All words in the input are compared against all words in each dropdown option.  
If a complete word match is found (regardless of order), that option is selected.

Example:  
Input: "Blue car"  
Option: "Car blue" → Selected

---

### 2️⃣ Most Word Matches
If no exact match is found, the extension selects the option containing the highest number of matching words.

Example:  
Input: "My country is Germany"  
Option: "Germany" → Selected

---

### 3️⃣ All Words Included
If no match is found above, the extension searches for options that include all words from the input, even as part of a longer string.

Example:  
Input: "Brandenburgische 78 Germany"  
Option: "Germany-Brandenburgische-78" → Selected

---

### 4️⃣ Any Word Match
As a fallback, the extension selects an option where at least one word from the input appears.

Example:  
Input: "My country is Germany"  
Option: "Germany-Brandenburgische-78" → Selected