# 🟠 AetherPanel Daemon

### Remote Minecraft Node Agent

**The infrastructure-side daemon powering AetherPanel node management, server operations, and real-time communication.**

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.1-orange?style=for-the-badge)
![License](https://img.shields.io/badge/license-Proprietary-red?style=for-the-badge)
![Runtime](https://img.shields.io/badge/Node.js-Required-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Component](https://img.shields.io/badge/component-Remote%20Node-black?style=for-the-badge)
![Platform](https://img.shields.io/badge/platform-Linux%20%7C%20Windows-blue?style=for-the-badge)

</div>

---

## 📖 About

**AetherPanel Daemon** is the remote node agent developed for **AetherPanel**, a centralized Minecraft server management platform by AetherPanel Labs.

The daemon operates directly on Minecraft hosting nodes, handling communication between the central panel and the underlying server infrastructure.

It receives authenticated management commands, performs supported operations locally, monitors system resources, manages Minecraft server processes, and reports node health and command execution results back to the panel.

Designed as an infrastructure component of AetherPanel, the daemon provides the execution layer required for remote server management.

### Project Information

| Property | Details |
|---|---|
| Project | AetherPanel Daemon |
| Developer | AetherPanel Labs |
| Version | `v1.0.1` |
| Component | Remote Node Agent |
| Runtime | Node.js |
| Architecture | Panel ↔ Node |
| Supported Platforms | Linux / Windows |
| License | Proprietary |

## ✨ Features

### 🌐 Panel Communication
- Authenticated panel-to-node communication.
- Automated node heartbeat reporting.
- Command polling and execution.
- Command result reporting.
- Long-running operation progress updates.
- Node identification and authentication.

### 📡 Node Monitoring
- Operating system detection.
- CPU core information.
- Memory usage and availability.
- Disk capacity and usage.
- System uptime.
- Node.js runtime information.
- Server resource statistics.

### 🎮 Minecraft Server Management
- Server creation.
- Server startup and shutdown.
- Server restart.
- Server reinstallation.
- Server deletion.
- Server process tracking.
- Server directory management.

### 📦 Supported Server Software

The daemon's downloader includes support definitions for:

- Vanilla
- Paper
- Purpur
- Velocity
- Waterfall
- Fabric
- Quilt
- Forge
- BungeeCord
- Mohist

Availability depends on the implemented downloader and upstream software APIs.

### 📟 Console & Logs
- Live console communication.
- Server command execution.
- Minecraft log retrieval.
- `logs/latest.log` reading.
- Daemon activity logging.
- Error and operation tracking.

### 👥 Player Management
Supported player-management operations include:

- OP and de-OP.
- Whitelist management.
- Player kicking.
- Player banning.
- Player pardoning.

### 🔌 Plugin Management
- Plugin-related management commands.
- Plugin file operations.
- Server-side plugin handling.

### 📁 File Management
- Directory listing.
- File reading and writing.
- File uploads and downloads.
- File renaming.
- Archive creation.
- Archive extraction.
- Server directory management.

### 🌍 World & Backup Management
- World management operations.
- Backup creation.
- Backup deletion.
- Backup restoration.

### ⚙️ Configuration Management
- Reading server properties.
- Updating server configuration.
- Resetting supported configuration values.
- Persistent daemon configuration.

### 🔒 Security Components
- Node authentication tokens.
- Server-directory path validation.
- Download URL validation.
- Private/internal network address restrictions for supported downloads.
- Controlled command handling.

### 📝 Logging & Diagnostics
- Persistent daemon logs.
- Error tracking.
- Command execution reporting.
- Node activity monitoring.

*Individual capabilities depend on the installed panel version, daemon implementation, and selected server software.*

## 🧰 Technology Requirements

| Component | Requirement |
|---|---|
| Runtime | Node.js |
| Package Manager | npm |
| Operating System | Linux / Windows |
| Minecraft Runtime | Java for Java Edition |
| Communication | HTTP / HTTPS |
| Authentication | Node ID + Authentication Token |
| Monitoring | Operating-system utilities |
| Storage | Local node storage |

### Operating System Utilities

On Linux, the daemon uses system utilities such as:

- `df`
- `ss`

Windows environments use corresponding Windows-specific commands.

## 📋 Prerequisites

Before installing the daemon, ensure that:

- Node.js is installed.
- npm is available.
- The AetherPanel application is accessible.
- A node has been registered in the panel.
- A valid node authentication token is available.
- Required network connectivity is configured.
- Java is installed for Minecraft Java Edition servers.

## 🚀 Installation

### 1. Obtain the Daemon Files

Clone your authorized AetherPanel Daemon repository or upload the project files to your node host.

```bash
git clone YOUR_REPOSITORY_URL
cd YOUR_PROJECT_DIRECTORY
```

Replace the example values with your actual repository URL and directory.

### 2. Install Dependencies

Navigate to the daemon directory and install the dependencies:

```bash
npm install
```

### 3. Configure the Daemon

Configure the panel connection, node identity, authentication token, and listening port.

### 4. Start the Daemon

Use the start script defined in `package.json`, or the appropriate Node.js entry point included in your release.

```bash
npm start
```

The actual startup command depends on the scripts and entry-point files included in your repository.

## ⚙️ Configuration

AetherPanel Daemon supports environment-based configuration and a local `config.json` file.

### Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PANEL_URL` | `http://localhost:3000` | AetherPanel API base URL |
| `NODE_ID` | `1` | Registered panel node ID |
| `NODE_TOKEN` | Empty | Node authentication token |
| `DAEMON_PORT` | `8787` | Daemon HTTP service port |
| `BIND_HOST` | `0.0.0.0` | Daemon bind address |

### Example Configuration

```bash
export PANEL_URL="https://panel.example.com"
export NODE_ID="1"
export NODE_TOKEN="YOUR_NODE_AUTH_TOKEN"
export DAEMON_PORT="8787"
export BIND_HOST="0.0.0.0"
```

**Important:** A valid `NODE_TOKEN` is required. The daemon exits if authentication credentials are not configured.

### Configuration File

Alternatively, create `config.json` in the daemon's root directory:

```json
{
  "panelUrl": "https://panel.example.com",
  "nodeId": 1,
  "token": "YOUR_NODE_AUTH_TOKEN",
  "port": 8787,
  "bindHost": "0.0.0.0",
  "heartbeatIntervalMs": 20000,
  "commandPollIntervalMs": 1000
}
```

The daemon loads the configuration file and merges its values with the default configuration.

Never publish actual authentication tokens or private configuration files.

## 📁 Directory Structure

The daemon uses the following runtime directory structure:

```text
daemon/
│
├── config.json
│
├── servers/
│   ├── server-1/
│   ├── server-2/
│   └── server-3/
│
├── logs/
│   └── agent.log
│
└── ...
```

### Runtime Files

| Path | Purpose |
|---|---|
| `config.json` | Local daemon configuration |
| `servers/` | Managed Minecraft server directories |
| `logs/agent.log` | Daemon activity and error logs |
| `.ram_mb` | Internal memory accounting |
| `.disk_mb` | Internal disk accounting |
| `.server.pid` | Server process tracking |
| `.server.starttime` | Server startup tracking |

Some internal files are generated dynamically and should not be manually modified while managed servers are running.

## 🔌 How It Works

AetherPanel Daemon operates as the execution component of the panel's remote-node architecture.

```text
                AETHERPANEL
              Central Web Panel
                      |
                      |
                Panel Backend
                      |
               Authenticated API
                      |
                      ▼
             AETHERPANEL DAEMON
                 Remote Node
                      |
          +-----------+-----------+
          |           |           |
          ▼           ▼           ▼
       Server 1    Server 2    Server 3
          |           |           |
          ▼           ▼           ▼
       Console     Files       Monitoring
```

### Communication Lifecycle

1. The daemon initializes using its configured credentials.
2. It establishes communication with the configured AetherPanel instance.
3. It periodically reports node health and system information.
4. It polls the panel for pending commands.
5. It executes supported operations locally.
6. It reports command results and progress.
7. It provides supported node-side HTTP services.

The panel and daemon must use matching node IDs, authentication credentials, API routes, and compatible protocol versions.

## 🔐 Security Recommendations

Before deploying AetherPanel Daemon on a production node:

- [ ] Never expose `NODE_TOKEN` or private configuration files.
- [ ] Use HTTPS for communication across untrusted networks.
- [ ] Restrict daemon HTTP ports using firewall rules.
- [ ] Use a dedicated low-privilege operating-system account where possible.
- [ ] Keep Node.js and npm dependencies updated.
- [ ] Protect server directories and configuration files.
- [ ] Back up important server worlds and data.
- [ ] Review permissions for managed directories.
- [ ] Restrict access to node-management endpoints.
- [ ] Avoid installing untrusted server plugins.
- [ ] Review daemon logs for unexpected activity.

**Security notice:** Never expose an unauthenticated daemon management endpoint to the public internet.

## 🧪 Troubleshooting

### Daemon exits because no token is configured

- Verify that `NODE_TOKEN` is configured.
- Alternatively, configure the `token` property in `config.json`.
- Restart the daemon after changing credentials.

### Panel connection or heartbeat fails

- Verify `PANEL_URL`.
- Confirm that the panel is online.
- Verify the registered `NODE_ID`.
- Check the authentication token.
- Review network connectivity, DNS, TLS, and firewall configuration.
- Inspect `logs/agent.log`.

### Minecraft server fails to start

- Verify Java installation and `PATH`.
- Confirm the selected server software downloaded correctly.
- Review the server's `logs/latest.log`.
- Check available disk space and memory.
- Verify that the configured game port is available.

### CPU or process statistics are unavailable

- Verify the required operating-system utilities.
- Check operating-system permissions.
- Review daemon logs for monitoring errors.

## 🗺️ Roadmap

Potential future improvements:

- Automated daemon update workflow.
- Improved node diagnostics.
- Expanded system health monitoring.
- Linux and Windows service-manager integration.
- Additional infrastructure metrics.
- Enhanced node installation automation.

*Roadmap items are potential improvements and are not guaranteed release commitments.*

## 🤝 Contributions & Support

Bug reports, technical suggestions, and improvement requests should include:

- Operating system and version.
- Node.js version.
- Daemon version.
- Error messages.
- Relevant logs with authentication tokens removed.
- Reproduction steps.

All contributions and use of the Software remain subject to the applicable proprietary license.

## 📜 License & Copyright

**AetherPanel Daemon is proprietary software developed and maintained by AetherPanel Labs.**

Copyright © 2026 AetherPanel Labs. All Rights Reserved.

This software is governed by the **AetherPanel Proprietary Software License** included in the repository's `LICENSE` file.

Unless expressly authorized in writing or otherwise permitted by applicable law, unauthorized activities including the following are prohibited:

- Source code modification.
- Redistribution and republication.
- Rebranding and misrepresentation.
- Unauthorized commercial exploitation.
- Unauthorized derivative works.
- False ownership or authorship claims.

Public availability of this repository does not grant automatic rights to modify, redistribute, sublicense, or commercially exploit the Software.

See [`LICENSE`](LICENSE) for the complete licensing terms.

---

## 👨‍💻 Developer

**ZENSEIBABE**

Creator & Maintainer of AetherPanel and AetherPanel Daemon.

**Software:** AetherPanel Daemon  
**Version:** `v1.0.0`  
**Component:** Remote Minecraft Node Agent  
**Copyright:** © 2026 AetherPanel Labs

---

<div align="center">

### 🟠 AETHERPANEL DAEMON

**Powering the Infrastructure Behind AetherPanel.**

*One Panel. Multiple Nodes. Centralized Control.*

**© 2026 AetherPanel Labs. All Rights Reserved.**

</div>
