# 🟠 AetherPanel Daemon

**AetherPanel Daemon** is the remote node agent for **AetherPanel**. It runs on each hosting node, manages Minecraft servers and bot workloads, receives commands from the panel, and reports node health and command results.

> **Version:** `1.0.1`  
> **Author:** AetherPanel  
> **Component:** Remote Minecraft Node Daemon

---

## ✨ Features

- **Panel-to-node communication** using authenticated API requests.
- **Node heartbeat reporting**, including operating system, CPU count, memory, disk space, uptime, and Node.js version.
- **Minecraft server lifecycle management:** create, start, stop, restart, reinstall, and delete.
- **Bot hosting:** create, start, stop, restart, and delete bot servers using Node.js, Python, C#, Bun, Dart, or Rust runtimes.
- **Multiple server software options** supported by the daemon's downloader, including Vanilla, Paper, Purpur, Velocity, Waterfall, Fabric, Quilt, Forge, BungeeCord, and Mohist.
- **Live server statistics** such as CPU usage, memory use, disk use, player count, uptime, and status.
- **Console and log support**, including command execution and reading `logs/latest.log`.
- **Player management** for supported actions such as OP/de-OP, whitelist, kick, ban, and pardon.
- **Plugin management** and file operations through the panel command system.
- **World and backup operations**, including world management, backup creation/deletion, and backup restoration.
- **Server configuration support**, including reading, saving, and resetting server properties.
- **File management** for listing, reading, writing, uploading, downloading, renaming, zipping, and extracting files.
- **Progress reporting** for supported long-running commands.
- **Path validation** to help prevent file operations from escaping a server's directory.
- **Download URL checks** designed to block private/internal network addresses.
- **Persistent daemon logs** written to `logs/agent.log`.

Feature availability depends on the command and server software supported by the installed panel and daemon versions.

---

## 🧰 Requirements

- Linux with a supported package manager for the automated installer.
- Node.js 22+, npm, Python 3, and PM2 (installed by `installer.sh`).
- Docker is recommended for isolated multi-language bot runtimes; without it, only runtimes installed directly on the host are available.
- Network access from the daemon to the AetherPanel API.
- Java installed for Java Edition servers.
- Required operating-system tools for node monitoring and process detection. On Linux, the daemon uses tools such as `df` and `ss`; Windows uses Windows-specific commands.
- A valid node ID and node authentication token issued/configured for your panel.

---

## 📦 Installation

Run the daemon installer as root on the Linux node host:

```bash
curl -fsSL https://raw.githubusercontent.com/aetherpanelofficial/daemon/main/installer.sh -o installer.sh
sudo bash installer.sh
```

The installer configures the panel URL, node ID/token, daemon port, PM2 process, and runtime directories. It installs Node.js 22+, Python, and PM2. Docker installation is offered for isolated bot runtimes; if Docker is skipped, only runtimes installed directly on the host can run bots. The default installation directory is `/etc/aetherpanel`.

The installer creates `servers/`, `logs/`, and `bots/`; these are runtime data and should not be committed to GitHub. `config.json` contains the node token and is also excluded from Git.

---

## ⚙️ Configuration

The daemon supports environment variables and a `config.json` file in the daemon's root directory.

### Environment variables

| Variable | Default | Description |
|---|---|---|
| `PANEL_URL` | `http://localhost:3000` | Base URL of the AetherPanel API. Set this to the reachable panel URL. |
| `NODE_ID` | `1` | Numeric node ID registered in the panel. |
| `NODE_TOKEN` | Empty | Authentication token for the node. Required; the daemon exits if no token is configured. |
| `DAEMON_PORT` | `8787` | Port used by the daemon's HTTP service. |
| `BIND_HOST` | `0.0.0.0` | Address on which the daemon HTTP service binds. |

Example Linux session:

```bash
export PANEL_URL="https://panel.example.com"
export NODE_ID="1"
export NODE_TOKEN="REPLACE_WITH_YOUR_NODE_TOKEN"
export DAEMON_PORT="8787"
export BIND_HOST="0.0.0.0"
```

Then start the daemon using your configured entry point.

### `config.json`

Create `config.json` in the daemon root if you prefer file-based configuration:

```json
{
  "panelUrl": "https://panel.example.com",
  "nodeId": 1,
  "token": "REPLACE_WITH_YOUR_NODE_TOKEN",
  "port": 8787,
  "bindHost": "0.0.0.0",
  "heartbeatIntervalMs": 20000,
  "commandPollIntervalMs": 1000
}
```

Replace the example URL, node ID, and token with your actual configuration. The daemon loads `config.json` and merges it with its defaults. Keep the token private and do not commit real credentials to GitHub.

---

## 📁 Runtime directories and files

The daemon creates or uses the following paths relative to its application directory:

```text
daemon/
├── config.json          # Optional local configuration
├── servers/
│   └── <server-id>/     # Minecraft server files for each server
├── logs/
│   └── agent.log        # Daemon activity log
├── bots/
│   ├── state.json       # Bot server metadata
│   └── <server-id>/     # Bot files and daemon.log
└── ...
```

- `servers/<server-id>/` contains the files for a managed server.
- `bots/<server-id>/` contains bot files and process logs; Docker-backed bots run in containers with this directory mounted at `/app`.
- `bots/state.json` stores daemon bot metadata.
- `servers/<server-id>/logs/latest.log` is owned by the Minecraft server's logging system; the daemon reads it rather than writing console output into it.
- `logs/agent.log` stores daemon activity and error messages.
- `bots/`, `servers/`, and `logs/` are runtime data; `.gitignore` excludes them from source control.
- Internal files such as `.ram_mb`, `.disk_mb`, `.server.pid`, and `.server.starttime` may be used for resource accounting and process tracking.

Do not manually edit or delete runtime files while a server is running unless you understand the consequences.

---

## 🔌 How it works

1. The daemon connects to the panel using the configured panel URL and node token.
2. It periodically sends a heartbeat containing node health and system information.
3. It polls the panel for pending commands for its configured node.
4. It executes supported commands on the node.
5. It reports command results and progress to the panel.
6. It serves node-side HTTP endpoints used by the panel.

The panel and daemon must be configured with matching node IDs and credentials. The panel API routes and authentication format must also match the daemon version.

---

## 🔐 Security recommendations

- **Never publish your real `NODE_TOKEN` or `config.json` credentials.**
- Use HTTPS for panel communication when the daemon connects across an untrusted network.
- Restrict access to the daemon's HTTP port with a firewall; do not expose it publicly unless your architecture requires it and access is properly secured.
- Use a dedicated, low-privilege operating-system account where possible instead of running the daemon as root/Administrator.
- Keep Node.js and project dependencies updated.
- Back up server worlds and important configuration before reinstalling, deleting, or restoring a server.
- Review file permissions for the daemon directory and all managed server directories.
- Do not run untrusted code or install unknown plugins on production nodes.

---

## 🧪 Troubleshooting

### Daemon exits because no token is configured

Set `NODE_TOKEN` or provide the `token` property in `config.json`. Restart the daemon after updating the configuration.

### Panel connection or heartbeat fails

- Verify `PANEL_URL` is correct and reachable from the node.
- Confirm the panel is running and its API routes match this daemon version.
- Check that `NODE_ID` exists in the panel and the token is correct.
- Check DNS, TLS certificates, routing, and firewall rules.
- Review `logs/agent.log` for details.

### Minecraft server will not start

- Verify Java is installed and available in `PATH` for Java Edition servers.
- Check that the selected server software downloaded successfully.
- Review the server's own `logs/latest.log`.
- Ensure the configured game port is available and allowed by the host firewall.

### CPU/process statistics are missing on Linux

Check that required system tools are installed and that the daemon's operating-system user has permission to inspect listening processes.

---

## 🗺️ Roadmap

Potential future improvements:

- Documented service-manager installation for Linux and Windows.
- More detailed health checks and node diagnostics.
- Automated daemon update workflow.
- Expanded monitoring and operational metrics.

---

## 🤝 Contributing

Contributions, bug reports, and suggestions are welcome. Please include:

- Operating system and version.
- Node.js version.
- A concise description of the issue.
- Relevant daemon logs with tokens and other secrets removed.
- Reproduction steps where possible.

---

## 📄 License

No license information was provided in the supplied daemon source. Add a `LICENSE` file and update this section before distributing the project publicly.

---

**AetherPanel Daemon v1.0.0**  
Made by **AetherPanel** 🟠
