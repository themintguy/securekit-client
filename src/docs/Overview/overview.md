# SecureKit Case Study

## Overview
SecureKit encrypts files on the client side by deriving an in-memory encryption key using PBKDF and encrypting the file into a binary ciphertext with AES-256-GCM. Only the encrypted binary data is uploaded and stored, while encryption keys are never persisted or transmitted, ensuring true zero-knowledge security.


# Secure Storage Flow


###  File Encryption & Storage Flow

SecureKit follows a strict zero-knowledge encryption flow to ensure that user files remain confidential at all times, even in the event of backend or cloud infrastructure compromise.

### 1. File Selection (Client)

The user selects a file through the SecureKit web interface. At this stage, the file exists only in the user’s local environment and has not been transmitted to the backend.

---

### 2. Key Derivation (In-Memory)

A cryptographic encryption key is derived locally using a **Password-Based Key Derivation Function (PBKDF)**.

* The derived key exists **only in RAM**
* The key is **never stored, logged, or transmitted**
* A unique salt and iteration count are used per user/session

---

### 3. Client-Side Encryption

The selected file is encrypted locally using **AES-256-GCM**, producing a binary ciphertext.

* Ensures **confidentiality** (encryption)
* Ensures **integrity and authenticity** (GCM authentication tag)
* The output is a secure binary blob (`.bin`)

---

### 4. Encrypted Upload

Only the encrypted binary data is uploaded to the backend via secure HTTPS.

![System Architecture](/public/s3Bin.png)


* Plaintext file data never leaves the client
* Backend services have zero access to encryption keys

---

### 5. Secure Storage

The encrypted binary file is stored in **AWS S3**, while file metadata (name, size, timestamps, ownership) is stored separately in **PostgreSQL**.

* Encryption keys are not stored in the database
* Object storage contains only ciphertext

---

### 6. Authentication & Access Control

Access to encrypted files is protected using **JWT-based authentication** stored in **HTTP-only cookies**, with optional OAuth integration via Passport.js.

---

### 7. File Retrieval & Decryption

When a user downloads a file:

1. The encrypted binary is retrieved from storage
2. The encryption key is re-derived locally in memory
3. The file is decrypted client-side
4. The original file is restored without exposing plaintext to the backend

---

##  Zero-Knowledge Guarantee

At no point does SecureKit store, persist, or transmit encryption keys.
Even with full access to databases, servers, or cloud storage, attackers cannot decrypt user files.

---
