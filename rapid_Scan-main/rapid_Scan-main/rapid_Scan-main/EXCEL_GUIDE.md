# 📄 How to Upload Student List (Excel Guide)

To create a class and add students, you must upload an Excel file (`.xlsx` or `.xls`) with a specific format.

## ✅ Correct Format
The file **MUST** have exactly these two headers in the first row:

| Column A | Column B |
| :--- | :--- |
| **REGISTRATION** | **NAME** |
| REG001 | John Doe |
| REG002 | Jane Smith |

### 🚨 Important Rules:
1.  **First Row:** Must contain headers `REGISTRATION` and `NAME`.
2.  **Spelling:** The spelling must be exact (case-insensitive, so "Registration" or "registration" is fine, but "Reg No" is **NOT** allowed).
3.  **Order:** Column 1 must be Registration, Column 2 must be Name.
4.  **No Empty Rows:** Ensure there are no empty rows between students.

## ❌ Common Mistakes (Will Cause Error)
*   Using "Reg No" instead of "REGISTRATION".
*   Using "Student Name" instead of "NAME".
*   Swapping columns (Name first, Registration second).
*   Uploading a CSV file (only Excel is supported).

## 📥 Example Template
You can create a file looking like this:

|   | A | B |
| :--- | :--- | :--- |
| **1** | **REGISTRATION** | **NAME** |
| **2** | 123456 | Alice |
| **3** | 123457 | Bob |

---
*If you see an error "Invalid format", please double-check the headers in Row 1.*
