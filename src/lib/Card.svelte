<script lang="ts">
  import { resolve } from '$app/paths';

  type Props = {
    colId: number;
    id: number;
    title: string;
    description: string;
  };

  let { colId, id, title, description }: Props = $props();
</script>

<div>
  <a href={resolve(`/collections/${colId}/cards/${id}`)}>
    <h2>{title}</h2>
  </a>
  <p>{description}</p>
</div>
