hexo.extend.filter.register('after_init', function(){
  const old_generator = hexo.extend.generator.get('index');
  
  if (old_generator) {
    hexo.extend.generator.register('index', function(locals){
      // 过滤逻辑
      const filteredPosts = locals.posts.filter(post => {
        // 1. 如果 Front-matter 中有 hide: true，则过滤
        if (post.hide) return false;

        // 2. 检查分类中是否包含 cooking 或 alg
        if (post.categories && post.categories.data.length > 0) {
          const hasForbiddenCategory = post.categories.data.some(cat => {
            const name = cat.name.toLowerCase(); // 转小写匹配，防止大小写坑
            return name === 'cooking' || name === 'alg';
          });
          if (hasForbiddenCategory) return false;
        }

        return true;
      });

      return old_generator.call(this, Object.assign({}, locals, {
        posts: filteredPosts
      }));
    });
  }
});