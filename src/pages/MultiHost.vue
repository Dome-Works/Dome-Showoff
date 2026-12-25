<script setup lang="ts">
import { track } from '../analytics'
import { REPO_URL } from '../site'
import AppFrame from '../components/ui/AppFrame.vue'
import CodeBlock from '../components/ui/CodeBlock.vue'
import PageIntro from '../components/ui/PageIntro.vue'
import PageSection from '../components/ui/PageSection.vue'

// Copy from "Content facts" in DESIGN.md.
function onCopied(success: boolean) {
  track('install_command_copied', { success, step: 'socket-key', method: 'multi-host' })
}
</script>

<template>
  <PageIntro eyebrow="// multi-host" title="Manage Docker on multiple hosts">
    <p>Run one Socket on each Docker host. See their containers and Compose stacks in one web interface.</p>
    <p>
      Looking for a Portainer or Dockge alternative? DOME is a self-hosted Docker manager, and this page shows what it
      does.
    </p>
    <a class="btn primary" href="/install/">Install DOME</a>
  </PageIntro>

  <div class="container shot">
    <AppFrame
      src="/media/overview.jpg"
      alt="DOME Overview page with totals for hosts online, containers running, available updates and hosts needing attention, above one card each for edge-pi, local and nas."
      :width="1600"
      :height="850"
      eager
    />
    <p class="caption">Three hosts and their running containers on one page.</p>
  </div>

  <PageSection id="sockets" title="One Socket per host">
    <p>
      The Socket is a small agent on each host. It talks only to the Docker Engine on that host, through the local Unix
      socket.
    </p>
    <ul>
      <li>The Server stores your hosts and calls each Socket over HTTPS. It never connects to a Docker Engine.</li>
      <li>The Client is the web interface in your browser. It talks only to the Server.</li>
      <li>A Socket only accepts requests with its key.</li>
      <li>On pairing, the Server pins the Socket's self-signed certificate and refuses a different one.</li>
    </ul>
  </PageSection>

  <PageSection id="add-host" title="Add a host">
    <p>The Server must be able to reach the Socket over HTTPS.</p>
    <ol>
      <li>
        Run a Socket on the host, using the <code>socket</code> service from
        <a :href="`${REPO_URL}/blob/main/docker-compose.yml`"><code>docker-compose.yml</code></a>.
      </li>
      <li>
        <p>Get the Socket's key:</p>
        <CodeBlock :lines="['docker logs dome-socket']" @copied="(e) => onCopied(e.success)" />
        <p>Copy the key from the <code>DOME SOCKET KEY</code> block.</p>
      </li>
      <li>In DOME, go to <strong>Hosts</strong> and choose <strong>Add host</strong>.</li>
      <li>Enter a unique name, the Socket's <code>https://</code> address and the key.</li>
    </ol>
  </PageSection>

  <div class="container">
    <AppFrame
      src="/media/hosts.jpg"
      alt="DOME host list with the Add host button: edge-pi, local and nas are all online, next to a tree of their stacks and containers."
      :width="1600"
      :height="850"
    />
    <p class="caption">Every host you add appears in the list with its status.</p>
  </div>

  <PageSection id="overview" title="See every host at a glance">
    <p>
      The Overview page has a card per host with its status, running containers and available image updates. Hosts that
      need attention come first.
    </p>
    <ul>
      <li>See reachability, pairing and version status for every Socket.</li>
      <li>Get a reminder when a Socket's version differs from the Server's.</li>
      <li>Open a host's Topology, Containers, Stacks or Settings tab.</li>
      <li>Press Ctrl+K or Cmd+K to jump to any host, stack, container or volume.</li>
    </ul>
  </PageSection>

  <PageSection id="troubleshooting" title="Fix a host that does not connect">
    <div>
      <h3>Host is unreachable</h3>
      <p>
        Check that the Socket is running and that the Server can reach its address. Check firewalls between hosts. For
        the Socket that runs next to the Server in Docker, use <code>https://socket:8080</code>, not
        <code>localhost</code>.
      </p>
    </div>
    <div>
      <h3>Needs pairing or key rejected</h3>
      <p>
        Enter the key from the Socket's logs with <strong>Change key</strong> in the host's Settings tab. Server and
        Socket must run the same DOME version.
      </p>
    </div>
    <div>
      <h3>Certificate changed</h3>
      <p>
        The Socket's <code>socket-data</code> volume was recreated. Use <strong>Change key</strong> with the new key from
        its logs.
      </p>
    </div>
    <div>
      <h3>No containers listed</h3>
      <p>
        Check that Docker is running and that <code>/var/run/docker.sock</code> is mounted into the Socket and readable.
      </p>
    </div>
  </PageSection>

  <PageSection id="limits" title="Good to know">
    <ul>
      <li>
        Images run on <code>linux/amd64</code> and <code>linux/arm64</code>. There is no support for Windows hosts or
        remote Docker Engines over <code>tcp://</code>.
      </li>
      <li>Data loads on demand. There are no live Docker events.</li>
      <li>There is one admin account.</li>
      <li>
        Run DOME on a trusted homelab or private network. Do not expose the Server, Socket or Client to the internet
        without extra access controls.
      </li>
    </ul>
  </PageSection>
</template>

<style scoped>
.shot {
  margin-top: var(--space-7);
}
.caption {
  margin-top: var(--space-3);
  color: var(--text-muted);
  font-size: var(--fs-small);
}
</style>
