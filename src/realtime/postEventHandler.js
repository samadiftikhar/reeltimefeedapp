// Applies a socket event to every cached page of the feed.
// Cache keys look like ['feed', 'posts', page, limit].
export const postEventHandler = ({ data, queryClient }) => {
  const cachedPages = queryClient.getQueriesData({ queryKey: ['feed', 'posts'] })

  cachedPages.forEach(([queryKey, oldData]) => {
    if (!oldData) return

    const [, , page, limit] = queryKey
    let posts = oldData.posts

    switch (data.action) {
      case 'create':
        if (page !== 1 || posts.some((p) => p._id === data.post._id)) return
        posts = [{ ...data.post, creator: data.creator }, ...posts].slice(0, limit)
        break

      case 'update':
        posts = posts.map((p) => (p._id === data.post._id ? data.post : p))
        break

      case 'delete':
        posts = posts.filter((p) => p._id !== data.postId)
        break

      default:
        return
    }

    queryClient.setQueryData(queryKey, { ...oldData, posts })
  })

  // A new or deleted post shifts the others between pages, so refetch those.
  if (data.action === 'create' || data.action === 'delete') {
    queryClient.invalidateQueries({ queryKey: ['feed', 'posts'] })
  }
}
