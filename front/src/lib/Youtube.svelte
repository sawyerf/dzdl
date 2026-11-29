<script lang="ts">
  import "@fortawesome/fontawesome-free/css/all.min.css";
  import { getApi } from "$lib/api";

  let props: { url: string } = $props();
</script>

<button onclick={() => getApi("youtube", { url: props.url })}>
  <i class="fa-brands fa-youtube"></i>
  Download as MP3
</button>

<style>
  button {
    align-self: center;
    margin-top: 20px;
    padding: 10px 20px;
    cursor: pointer;
    font-size: 1.1rem;
    color: var(--primary-text);
    background-color: var(--input-bg);
    border: 1px solid var(--primary-border);
    border-radius: 7px;
  }
  button:hover {
    background-color: var(--secondary-bg);
  }
  i {
    color: #ff0000;
    margin-right: 6px;
  }
</style>
