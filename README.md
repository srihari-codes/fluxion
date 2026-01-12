# 🚀 Fluxion - Zero-Trust Encrypted File Sharing

live deployed project: https://fluxion-plum.vercel.app

<div align="center">

![Fluxion Logo](https://img.shields.io/badge/Fluxion-Zero%20Trust-blue?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0xMyAxMFYzTDQgMTRoN3Y3bDktMTFoLTd6Ii8+PC9zdmc+)

**Military-Grade Encryption • Peer-to-Peer • Zero Knowledge**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=nodedotjs)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.0-47A248?style=flat-square&logo=mongodb)](https://www.mongodb.com/)
[![WebRTC](https://img.shields.io/badge/WebRTC-PeerJS-333333?style=flat-square&logo=webrtc)](https://peerjs.com/)

[Demo](#-demo) • [Features](#-key-features) • [Architecture](#-architecture) • [Quick Start](#-quick-start) • [API Reference](#-api-reference)

</div>

---

## 👥 Contributors

Built with ❤️ by an amazing team of developers:

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/srihari-codes">
        <img src="https://github.com/srihari-codes.png" width="100px;" alt="Srihari P"/>
        <br />
        <sub><b>Srihari P</b></sub>
      </a>
      <br />
      <a href="https://github.com/srihari-codes" title="GitHub">💻</a>
      <a href="https://linkedin.com/in/iamsrihari" title="LinkedIn">🔗</a>
    </td>
    <td align="center">
      <a href="https://github.com/rakavip2-bot">
        <img src="https://github.com/rakavip2-bot.png" width="100px;" alt="Rakavi P"/>
        <br />
        <sub><b>Rakavi P</b></sub>
      </a>
      <br />
      <a href="https://github.com/rakavip2-bot" title="GitHub">💻</a>
      <a href="https://linkedin.com/in/iamrakavi" title="LinkedIn">🔗</a>
    </td>
    <td align="center">
      <a href="https://github.com/Durai77">
        <img src="https://github.com/Durai77.png" width="100px;" alt="Durai R"/>
        <br />
        <sub><b>Durai R</b></sub>
      </a>
      <br />
      <a href="https://github.com/Durai77" title="GitHub">💻</a>
      <a href="https://linkedin.com/in/durai77" title="LinkedIn">🔗</a>
    </td>
    <td align="center">
      <a href="https://github.com/Gokul-CyberSec">
        <img src="https://github.com/Gokul-CyberSec.png" width="100px;" alt="Gokul Amaran"/>
        <br />
        <sub><b>Gokul Amaran</b></sub>
      </a>
      <br />
      <a href="https://github.com/Gokul-CyberSec" title="GitHub">💻</a>
      <a href="https://linkedin.com/in/gokulamaran" title="LinkedIn">🔗</a>
    </td>
  </tr>
</table>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Architecture](#-architecture)
- [Repository Structure](#-repository-structure)
- [Tech Stack](#-tech-stack)
- [Cryptographic Design](#-cryptographic-design)
- [Quick Start](#-quick-start)
- [API Reference](#-api-reference)
- [Workflow Diagrams](#-workflow-diagrams)
- [Security Model](#-security-model)
- [Contributing](#-contributing)

---

## 🎯 Overview

**Fluxion** is a zero-trust, end-to-end encrypted file sharing platform that ensures your data remains private - even from us. Built with military-grade encryption (AES-256-GCM + RSA-2048), Fluxion offers two distinct sharing modes:

1. **🕐 Temporary Share (Quick)** - Instant P2P file transfer via WebRTC. No login required. Files never touch our servers.

2. **🔒 Permanent Share (Secure)** - Encrypted cloud storage with digital signatures. Files are encrypted client-side before upload.

### Why Fluxion?

| Traditional Cloud Storage  | Fluxion                                                     |
| -------------------------- | ----------------------------------------------------------- |
| Server can read your files | **Zero-knowledge encryption** - server only sees ciphertext |
| Trust the provider         | **Trustless architecture** - verify with digital signatures |
| Centralized storage        | **Hybrid P2P + Cloud** - choose your sharing method         |
| Single encryption layer    | **Layered encryption** - AES-256 + RSA-2048                 |

---

## ✨ Key Features

### 🔐 Zero-Trust Security

- **Client-side encryption** - All cryptographic operations happen in your browser
- **Private keys never leave your device** - Stored only in session memory, never persisted
- **Digital signatures** - Verify sender authenticity with RSA-PSS signatures
- **No backdoors** - Even we cannot decrypt your files

### 📤 Dual Sharing Modes

#### Temporary Share (P2P)

- ✅ No account required
- ✅ Direct peer-to-peer transfer via WebRTC
- ✅ Files never stored on servers
- ✅ 6-digit room codes for easy sharing
- ✅ Real-time transfer progress

#### Permanent Share (Cloud)

- ✅ Google OAuth authentication
- ✅ Encrypted file storage in MongoDB
- ✅ Send to any registered user by email
- ✅ Inbox with received files
- ✅ Sender verification with signatures

### 🛡️ Cryptographic Features

- **AES-256-GCM** - Symmetric encryption with authentication
- **RSA-OAEP (2048-bit)** - Asymmetric key exchange
- **RSA-PSS** - Digital signatures for authenticity
- **SHA-256** - Cryptographic hashing
- **Web Crypto API** - Browser-native, audited crypto

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              FLUXION ARCHITECTURE                           │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                         FRONTEND (React + TypeScript)                │   │
│  │                                                                      │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐   │   │
│  │  │  Landing    │  │  Dashboard  │  │  Send File  │  │  Receive   │   │   │
│  │  │    Page     │  │             │  │             │  │   Files    │   │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘   │   │
│  │                                                                      │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐ │   │
│  │  │                     CRYPTO LAYER (Web Crypto API)               │ │   │
│  │  │  • AES-256-GCM Encryption    • RSA-2048 Key Exchange            │ │   │
│  │  │  • RSA-PSS Signatures        • SHA-256 Hashing                  │ │   │
│  │  └─────────────────────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                      │                                      │
│                                      ▼                                      │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │             UNIFIED BACKEND SERVER (Node.js)                         │   │
│  │                                                                      │   │
│  │  ┌────────────────────────┐    ┌────────────────────────────────┐    │   │
│  │  │  Express API (Port 3000)│    │  PeerJS Signaling (Port 9000) │    │   │
│  │  │  • Google OAuth         │    │  • WebRTC Signaling           │    │   │
│  │  │  • JWT Authentication   │    │  • Direct P2P Connection      │    │   │
│  │  │  • Encrypted Storage    │    │  • Room Management            │    │   │
│  │  │  • User Management      │    │                               │    │   │
│  │  └────────────────────────┘    └────────────────────────────────┘    │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                      │                                      │
│                                      ▼                                      │
│  ┌──────────────────────────────────┐                                       │
│  │           MONGODB                │                                       │
│  │  • User Profiles                 │                                       │
│  │  • Public Keys                   │                                       │
│  │  • Encrypted Files (Base64)      │                                       │
│  └──────────────────────────────────┘                                       │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📁 Repository Structure

```
fluxion/
│
├── 📂 frontend/          # React + TypeScript Frontend
│   ├── 📂 src/
│   │   ├── 📂 components/         # UI Components
│   │   │   ├── Dashboard.tsx      # Main dashboard after login
│   │   │   ├── LandingPage.tsx    # Homepage with sharing options
│   │   │   ├── Login.tsx          # Google OAuth login
│   │   │   ├── SendFile.tsx       # Encrypted file sending
│   │   │   ├── ReceiveFiles.tsx   # Inbox & decryption
│   │   │   ├── TemporaryShare.tsx # P2P WebRTC sharing
│   │   │   ├── PrivateKeyManager.tsx # Key import/export
│   │   │   └── 📂 ui/             # Shadcn UI components
│   │   │
│   │   ├── 📂 lib/                # Core Libraries
│   │   │   ├── crypto.ts          # 🔐 All cryptographic operations
│   │   │   ├── keyStorage.ts      # IndexedDB + session key storage
│   │   │   ├── api.ts             # Backend API client
│   │   │   └── utils.ts           # Utility functions
│   │   │
│   │   ├── 📂 contexts/           # React Contexts
│   │   │   └── AuthContext.tsx    # Authentication state
│   │   │
│   │   ├── 📂 config/             # Configuration
│   │   │   └── api.ts             # API endpoints config
│   │   │
│   │   ├── 📂 pages/              # Route Pages
│   │   │   ├── Index.tsx          # /app route
│   │   │   └── NotFound.tsx       # 404 page
│   │   │
│   │   ├── App.tsx                # Main app with routing
│   │   └── main.tsx               # Entry point
│   │
│   ├── package.json
│   ├── vite.config.ts             # Vite configuration
│   ├── tailwind.config.ts         # Tailwind CSS config
│   └── tsconfig.json              # TypeScript config
│
├── 📂 backend/             # 🚀 Unified Backend Server
│   ├── 📂 src/
│   │   ├── index.js               # ⚡ Main server (Express API + PeerJS)
│   │   │
│   │   ├── 📂 config/
│   │   │   └── db.js              # MongoDB connection
│   │   │
│   │   ├── 📂 controllers/        # Route handlers
│   │   │   ├── authController.js  # Google OAuth logic
│   │   │   ├── usersController.js # Public key management
│   │   │   └── filesController.js # Encrypted file operations
│   │   │
│   │   ├── 📂 middleware/
│   │   │   ├── auth.js            # JWT verification
│   │   │   └── rateLimiter.js     # Rate limiting
│   │   │
│   │   ├── 📂 models/             # MongoDB Schemas
│   │   │   ├── User.js            # User profile + public key
│   │   │   └── File.js            # Encrypted file metadata
│   │   │
│   │   └── 📂 routes/             # API Routes
│   │       ├── auth.js            # POST /auth/google
│   │       ├── users.js           # GET/POST /users/public-key
│   │       └── files.js           # POST /files/send, GET /files/inbox
│   │
│   └── package.json
│
└── README.md                      # You are here! 📍
```

---

## 🛠️ Tech Stack

### Frontend

| Technology         | Purpose                      |
| ------------------ | ---------------------------- |
| **React 18**       | UI framework with hooks      |
| **TypeScript**     | Type-safe JavaScript         |
| **Vite 7**         | Lightning-fast build tool    |
| **TailwindCSS**    | Utility-first styling        |
| **Shadcn/UI**      | Accessible component library |
| **PeerJS**         | WebRTC abstraction           |
| **TanStack Query** | Server state management      |
| **React Router**   | Client-side routing          |
| **Web Crypto API** | Native browser cryptography  |

### Backend

| Technology              | Purpose                  |
| ----------------------- | ------------------------ |
| **Node.js 18+**         | JavaScript runtime       |
| **Express.js**          | REST API framework       |
| **MongoDB**             | Document database        |
| **Mongoose**            | ODM for MongoDB          |
| **JWT**                 | Stateless authentication |
| **Google Auth Library** | OAuth 2.0 verification   |
| **Multer**              | File upload handling     |
| **PeerJS Server**       | WebRTC signaling         |

---

## 🔐 Cryptographic Design

### Key Hierarchy

```
User Registration
        │
        ▼
┌───────────────────────────────────────┐
│     CLIENT-SIDE KEY GENERATION        │
├───────────────────────────────────────┤
│                                       │
│  ┌─────────────────────────────────┐  │
│  │    ENCRYPTION KEY PAIR          │  │
│  │    (RSA-OAEP 2048-bit)          │  │
│  │                                 │  │
│  │  • Public Key → Server (DB)     │  │
│  │  • Private Key → User Download  │  │
│  └─────────────────────────────────┘  │
│                                       │
│  ┌─────────────────────────────────┐  │
│  │    SIGNING KEY PAIR             │  │
│  │    (RSA-PSS 2048-bit)           │  │
│  │                                 │  │
│  │  • Public Key → Server (DB)     │  │
│  │  • Private Key → User Download  │  │
│  └─────────────────────────────────┘  │
│                                       │
└───────────────────────────────────────┘
```

### File Encryption Flow

```
SENDER                                            RECEIVER
  │                                                   │
  │  1. Select File                                   │
  │  2. Generate AES-256 Key + Nonce                  │
  │  3. Encrypt File with AES-256-GCM                 │
  │         │                                         │
  │         ▼                                         │
  │  ┌─────────────────┐                              │
  │  │ Encrypted File  │──────────┐                   │
  │  └─────────────────┘          │                   │
  │                               │                   │
  │  4. Encrypt AES Key with      │                   │
  │     Receiver's RSA Public Key │                   │
  │         │                     │                   │
  │         ▼                     │                   │
  │  ┌─────────────────┐          │                   │
  │  │ Encrypted Key   │──────────┤                   │
  │  └─────────────────┘          │                   │
  │                               │                   │
  │  5. Sign Hash with            │                   │
  │     Sender's RSA Private Key  │                   │
  │         │                     │                   │
  │         ▼                     │                   │
  │  ┌─────────────────┐          │                   │
  │  │   Signature     │──────────┤                   │
  │  └─────────────────┘          │                   │
  │                               │                   │
  │                               ▼                   │
  │                        ┌─────────────┐            │
  │                        │   SERVER    │            │
  │                        │  (MongoDB)  │            │
  │                        └─────────────┘            │
  │                               │                   │
  │                               ▼                   │
  │                    6. Download Package            │
  │                               │                   │
  │                               │     7. Verify Signature
  │                               │        with Sender's Public Key
  │                               │            │
  │                               │            ▼
  │                               │     8. Decrypt AES Key
  │                               │        with Private Key
  │                               │            │
  │                               │            ▼
  │                               │     9. Decrypt File
  │                               │        with AES Key
  │                               │            │
  │                               │            ▼
  │                               │     ┌─────────────┐
  │                               └────▶│ Plain File  │
  │                                     └─────────────┘
```

### Private Key Storage Strategy

```
┌─────────────────────────────────────────────────────────┐
│                  KEY STORAGE MODEL                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  INDEXEDDB (Persistent)         SESSION MEMORY (Temp)   │
│  ┌───────────────────┐          ┌───────────────────┐   │
│  │  • Encryption     │          │  • Encryption     │   │
│  │    Public Key     │          │    Private Key    │   │
│  │                   │          │                   │   │
│  │  • Signing        │          │  • Signing        │   │
│  │    Public Key     │          │    Private Key    │   │
│  └───────────────────┘          └───────────────────┘   │
│                                         ▲               │
│                                         │               │
│                              User imports from          │
│                              downloaded .pem file       │
│                                                         │
│  ⚠️  Private keys NEVER persist in browser storage     │
│  ⚠️  Private keys cleared on tab close/logout          │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+
- **MongoDB** (local or Atlas)
- **Google Cloud Console** project with OAuth 2.0 credentials

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/fluxion.git
cd fluxion
```

### 2. Setup Unified Backend Server

```bash
cd backend-hybrid
npm install
```

Create `.env` file:

```env
PORT=3000
PEER_PORT=9000
MONGODB_URI=mongodb://localhost:27017/fluxion
JWT_SECRET=your-super-secret-jwt-key
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
FRONTEND_URL=http://localhost:5173
```

Start the server:

```bash
npm run dev
```

This will start:

- **Express API** on port 3000 (REST endpoints)
- **PeerJS Signaling Server** on port 9000 (WebRTC)

### 3. Setup Frontend

```bash
cd frontend-complete
npm install
```

Create `.env` file:

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
VITE_WEBRTC_HOST=localhost
VITE_WEBRTC_PORT=9000
```

Start the development server:

```bash
npm run dev
```

### 5. Open in Browser

Navigate to `http://localhost:5173` 🎉

---

## 📡 API Reference

### Authentication

#### `POST /auth/google`

Authenticate with Google OAuth credential.

**Request:**

```json
{
  "credential": "google-id-token"
}
```

**Response:**

```json
{
  "token": "jwt-token",
  "isNewUser": true,
  "userId": "user-mongo-id"
}
```

---

### Users

#### `POST /users/public-key`

Upload user's public keys (registration).

**Headers:** `Authorization: Bearer <token>`

**Request:**

```json
{
  "publicKey": "{\"encryption\":\"base64...\",\"signing\":\"base64...\"}"
}
```

#### `GET /users/public-key?email=user@example.com`

Get receiver's public key.

**Headers:** `Authorization: Bearer <token>`

**Response:**

```json
{
  "userId": "receiver-mongo-id",
  "publicKey": "{\"encryption\":\"base64...\",\"signing\":\"base64...\"}"
}
```

---

### Files

#### `POST /files/send`

Upload encrypted file.

**Headers:** `Authorization: Bearer <token>`

**Body:** `multipart/form-data`

- `file` - Encrypted file blob
- `receiverId` - Recipient user ID
- `encryptedAESKey` - RSA-encrypted AES key (base64)
- `nonce` - AES-GCM IV (base64)
- `authTag` - AES-GCM auth tag (base64)
- `signature` - RSA-PSS signature (base64)
- `senderPublicKey` - Sender's signing public key

#### `GET /files/inbox`

List received files.

**Headers:** `Authorization: Bearer <token>`

**Response:**

```json
[
  {
    "fileId": "file-mongo-id",
    "fileName": "document.pdf",
    "senderEmail": "sender@example.com",
    "uploadedAt": "2026-01-10T12:00:00Z"
  }
]
```

#### `GET /files/download/:fileId`

Download encrypted file with metadata.

**Headers:** `Authorization: Bearer <token>`

**Response:**

```json
{
  "encryptedFile": "base64-encrypted-content",
  "encryptedAESKey": "base64...",
  "nonce": "base64...",
  "authTag": "base64...",
  "signature": "base64...",
  "senderPublicKey": "base64...",
  "fileName": "document.pdf"
}
```

---

## 📊 Workflow Diagrams

### Permanent Share Flow

```
┌─────────┐     ┌─────────┐     ┌─────────┐     ┌─────────┐
│  User   │     │ Frontend│     │ Backend │     │ MongoDB │
└────┬────┘     └────┬────┘     └────┬────┘     └────┬────┘
     │               │               │               │
     │  Select File  │               │               │
     │──────────────▶│               │               │
     │               │               │               │
     │               │ Encrypt File  │               │
     │               │ (AES-256-GCM) │               │
     │               │               │               │
     │               │ Encrypt Key   │               │
     │               │ (RSA-OAEP)    │               │
     │               │               │               │
     │               │ Sign Data     │               │
     │               │ (RSA-PSS)     │               │
     │               │               │               │
     │               │  POST /files  │               │
     │               │──────────────▶│               │
     │               │               │    Store      │
     │               │               │──────────────▶│
     │               │               │               │
     │               │   Success     │               │
     │◀──────────────│◀──────────────│               │
     │               │               │               │
```

### Temporary Share Flow (P2P)

```
┌─────────┐                              ┌─────────┐
│ Sender  │                              │Receiver │
└────┬────┘                              └────┬────┘
     │                                        │
     │  Start Session                         │
     │  (Get Peer ID: 123456)                 │
     │                                        │
     │         Share Peer ID                  │
     │───────────────────────────────────────▶│
     │                                        │
     │                          Enter Peer ID │
     │◀───────────────────────────────────────│
     │                                        │
     │         WebRTC Connection              │
     │◀══════════════════════════════════════▶│
     │         (via PeerJS Server)             │
     │                                         │
     │  Select File                            │
     │                                         │
     │         Direct P2P Transfer             │
     │═══════════════════════════════════════▶│
     │         (No server storage)            │
     │                                        │
     │                            File Saved  │
     │                                        │
```

---

## 🔒 Security Model

### Threat Model

| Threat               | Mitigation                                                |
| -------------------- | --------------------------------------------------------- |
| Server compromise    | Zero-knowledge encryption - server only stores ciphertext |
| Man-in-the-middle    | TLS + WebRTC DTLS encryption                              |
| Key theft            | Private keys never leave client, session-only storage     |
| Sender impersonation | RSA-PSS digital signatures                                |
| Data tampering       | AES-GCM authenticated encryption                          |
| Brute force          | 2048-bit RSA, 256-bit AES                                 |

### What We Can't See

- ❌ Original file content
- ❌ File names (encrypted)
- ❌ Private keys
- ❌ P2P transfer content

### What We Store

- ✅ Encrypted file blobs
- ✅ Encrypted AES keys
- ✅ Public keys
- ✅ User emails (for lookup)
- ✅ Cryptographic metadata (nonce, auth tag, signature)

---

## 🧪 Testing

```bash
# Frontend tests
cd frontend-complete
npm run lint

# Backend tests (if available)
cd backend-hybrid
npm test
```

---

## 🚀 Deployment

### Environment Variables (Production)

**Unified Backend:**

```env
PORT=3000
PEER_PORT=9000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=production-secret-key
GOOGLE_CLIENT_ID=your-production-google-client-id
FRONTEND_URL=https://your-frontend-domain.com
```

**Frontend:**

```env
VITE_API_BASE_URL=https://your-backend-domain.com
VITE_GOOGLE_CLIENT_ID=your-production-google-client-id
VITE_WEBRTC_HOST=your-backend-domain.com
VITE_WEBRTC_PORT=9000
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**⚡ Fluxion - Share Files Your Way ⚡**

[Report Bug](https://github.com/your-username/fluxion/issues) • [Request Feature](https://github.com/your-username/fluxion/issues)

</div>
