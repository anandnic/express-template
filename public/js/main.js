const btn = document.querySelector('#get-posts-btn');
const output = document.querySelector('#output');
const form = document.querySelector('#add-post-form');

async function fetchPosts() {
  try {
    const response = await fetch('/api/posts');
    if (!response.ok) {
      throw new Error('Failed to fetch');
    }
    const posts = await response.json();
    output.innerHTML = '';
    console.log(posts)
    posts.forEach((post) => {
      const postElement = document.createElement('div');
      const button = document.createElement('button');
      button.textContent = 'update';
      postElement.textContent = post.title;
      output.appendChild(postElement);
      output.appendChild(button);
    })
  } catch (error) {
    throw new Error(error.message);
  }
  
};
async function addPost(e) {
e.preventDefault();
const formData = new FormData(this);
  const title = formData.get('title');
  console.log(title);
try {
const response = await fetch('/api/posts',{
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({title})
    
})
if(!response.ok) {
  throw new Error('Failed to send');
}
  const newPost = await response.json();
  const postElement = document.createElement('div');
  postElement.textContent = newPost.title;
  output.appendChild(postElement);
  fetchPosts();
} catch (err) {
  console.error(err);
}
  
}

btn.addEventListener('click', fetchPosts);
form.addEventListener('submit', addPost);