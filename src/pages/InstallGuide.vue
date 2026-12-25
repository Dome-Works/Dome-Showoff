<script setup lang="ts">
import { track } from '../analytics'
import { VERSION } from '../site'
import Install from '../components/sections/Install.vue'
import AppFrame from '../components/ui/AppFrame.vue'
import CodeBlock from '../components/ui/CodeBlock.vue'
import PageIntro from '../components/ui/PageIntro.vue'
import PageSection from '../components/ui/PageSection.vue'

const images = ['server', 'socket', 'client'].map((name) => `ghcr.io/dome-works/${name}:${VERSION}`)

// Copy from "Content facts" in DESIGN.md.
const variables = [
  ['Server', 'ConnectionStrings__Dome', 'Data Source=/var/lib/dome/dome.db', 'SQLite database location'],
  ['Server', 'DOME_RESET_ADMIN', '', 'Set to true to delete the admin account at startup'],
  ['Socket', 'DOME_SOCKET_KEY', '', 'Set your own Socket key'],
  ['Socket', 'Socket__CertificateDirectory', '/var/lib/dome-socket', 'Where the Socket keeps its key and certificate'],
  ['Socket', 'Docker__Endpoint', 'unix:///var/run/docker.sock', 'Docker Engine socket'],
  ['Socket', 'Docker__Compose__WorkingRoot', '/var/lib/dome/compose', 'Where the Socket writes stack Compose files'],
  ['Compose host', 'DOCKER_SOCKET_PATH', '/var/run/docker.sock', 'Docker socket on the host, mounted into the Socket'],
  ['Compose host', 'DOME_COMPOSE_ROOT', '/var/lib/dome/compose', 'Host folder for stack Compose files'],
]

function onCopied(success: boolean, step: string) {
  track('install_command_copied', { success, step, method: 'guide' })
}
</script>

<template>
  <PageIntro eyebrow="// install guide" title="Install DOME with Docker Compose">
    <p>
      Set up DOME, pin a version, configure it, back it up and reset the admin password. You need Docker Engine with
      Docker Compose v2. Published images run on <code>linux/amd64</code> and <code>linux/arm64</code>.
    </p>
  </PageIntro>

  <Install />

  <div class="container">
    <AppFrame
      src="/media/hosts.jpg"
      alt="DOME Hosts page listing edge-pi, local and nas as online, each with its HTTPS Socket address, version and date added. A services tree is on the right."
      :width="1600"
      :height="850"
    />
    <p class="caption">The Hosts page shows each host's status, Socket address and version.</p>
  </div>

  <PageSection id="pin-version" title="Pin a version">
    <p>
      The server, socket and client images are tagged <code>latest</code>, <code>MAJOR</code>,
      <code>MAJOR.MINOR</code> and the exact version. Pre-releases get only their exact version tag.
    </p>
    <p>To pin, replace <code>latest</code> in all three images with the same version. For example:</p>
    <CodeBlock :lines="images" :prompt="false" @copied="(e) => onCopied(e.success, 'pin')" />
  </PageSection>

  <PageSection id="configuration" title="Configuration">
    <p>Set these as environment variables, for example in your Compose file.</p>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Variable</th>
            <th scope="col">Component</th>
            <th scope="col">Default</th>
            <th scope="col">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="[component, name, value, purpose] in variables" :key="name">
            <th scope="row"><code>{{ name }}</code></th>
            <td data-label="Component">{{ component }}</td>
            <td data-label="Default"><code v-if="value">{{ value }}</code><template v-else>Unset{{ name === 'DOME_SOCKET_KEY' ? ' (generated)' : '' }}</template></td>
            <td data-label="Purpose">{{ purpose }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      Keep the default <code>DOME_COMPOSE_ROOT</code> unless you also make the path inside the container the same.
      Bind mounts in stacks only resolve when both paths match.
    </p>
  </PageSection>

  <PageSection id="backups" title="Data and backups">
    <p>
      DOME keeps its data in three places. The Server has a database. Every Docker host has its own Socket volume and
      Compose folder. The volumes survive updates.
    </p>
    <ul>
      <li>The <code>dome-data</code> volume: the Server's SQLite database, <code>/var/lib/dome/dome.db</code>.</li>
      <li>The <code>socket-data</code> volume: the Socket's key and certificate.</li>
      <li>The <code>/var/lib/dome/compose</code> folder on the host: the Compose files of your stacks.</li>
    </ul>
    <p>
      For a full backup, stop the Server and copy <code>dome-data</code>. Then, on every host, stop the Socket and copy
      <code>socket-data</code> and the Compose folder.
    </p>
    <p class="warning">
      <strong>Warning:</strong> <code>docker compose down -v</code> deletes both volumes. Do not use <code>-v</code>
      unless you want to start over.
    </p>
  </PageSection>

  <PageSection id="reset-password" title="Reset the admin password">
    <p>Your Sockets, stacks and settings are kept.</p>
    <ol>
      <li>Add <code>DOME_RESET_ADMIN: "true"</code> to the Server's <code>environment</code>.</li>
      <li>
        <p>Apply the change:</p>
        <CodeBlock :lines="['docker compose up -d']" @copied="(e) => onCopied(e.success, 'reset')" />
      </li>
      <li>Open DOME and create the admin account again.</li>
      <li>Remove <code>DOME_RESET_ADMIN</code>.</li>
      <li>
        <p>Apply the change again:</p>
        <CodeBlock :lines="['docker compose up -d']" @copied="(e) => onCopied(e.success, 'reset-cleanup')" />
      </li>
    </ol>
    <p class="warning">
      <strong>Warning:</strong> Do not skip steps 4 and 5. While the variable is set, every restart deletes the admin
      account.
    </p>
  </PageSection>

  <PageSection id="https" title="Add HTTPS">
    <p>
      The Client serves plain HTTP. Put a TLS reverse proxy, such as Caddy or Traefik, in front of port
      <code>5200</code>. When the proxy sends <code>X-Forwarded-Proto: https</code>, the session cookie is marked
      <code>Secure</code>.
    </p>
    <p>
      Do not put the Server, Socket or Client on the internet without extra access
      controls.
    </p>
  </PageSection>
</template>

<style scoped>
.caption {
  margin-top: var(--space-3);
  color: var(--text-muted);
  font-size: var(--fs-small);
}
.warning {
  padding: var(--space-3) var(--space-4);
  background: var(--surface);
  border: 1px solid var(--status-paused);
  border-radius: var(--radius-sm);
  font-size: var(--fs-small);
}
</style>
