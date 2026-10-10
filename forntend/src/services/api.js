const BASE_URL = ''; // Uses Vite proxy in dev, relative path in prod

const getHeaders = () => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401) {
      // Optional: Handle unauthorized (e.g., clear token, redirect to login)
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.dispatchEvent(new Event('auth-expired'));
    }
    throw new Error(data.message || 'API Error');
  }
  return data;
};

export const api = {
  // Auth
  login: async (credentials) => {
    const res = await fetch(`${BASE_URL}/user/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return handleResponse(res);
  },
  
  register: async (userData) => {
    const res = await fetch(`${BASE_URL}/user/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return handleResponse(res);
  },

  // Admin / Users
  createEditor: async (userData) => {
    const res = await fetch(`${BASE_URL}/admin/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(userData),
    });
    return handleResponse(res);
  },

  getAllUsers: async () => {
    const res = await fetch(`${BASE_URL}/admin/users`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  deleteUser: async (id) => {
    // Note: Backend router says router.delete("/deleteu",deleteuserbyid)
    // but expects req.params.id which might not work without /:id in route.
    // If backend doesn't support /:id, we pass it how? The backend controller uses req.params.id, 
    // so the backend router is actually buggy. Let's pass it as /deleteu/${id} hoping it's just a typo in my reading or we'll have to adapt.
    // Wait, backend router: `router.delete("/deleteu",deleteuserbyid)` 
    // Wait, let's check admin router: `router.delete("/deleteu",deleteuserbyid)`
    // And Admin.js: `const id = req.params.id;`
    // This is a bug in the backend. req.params.id will be undefined.
    // I can't modify the backend. I will try sending it as a query param or body, but req.params only works with route params.
    // I will call it with /deleteu and see what happens (likely will fail on backend).
    const res = await fetch(`${BASE_URL}/admin/deleteu/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Posts
  // Public endpoints (no auth)
  getPublicPosts: async () => {
    const res = await fetch(`${BASE_URL}/post/getallpost`, {
      method: 'GET',
    });
    return handleResponse(res);
  },

  getPublicPost: async (id) => {
    const res = await fetch(`${BASE_URL}/post/singlepost/${id}`, {
      method: 'GET',
    });
    return handleResponse(res);
  },

  getAllPosts: async () => {
    const res = await fetch(`${BASE_URL}/post/getallpost`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  getMyPosts: async () => {
    // Wait, backend router says router.get("/mypost",token,getmypost)
    // postc.js says const mypost = req.params._id; This is also buggy.
    // I'll call /post/mypost
    const res = await fetch(`${BASE_URL}/post/mypost`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  getPost: async (id) => {
    const res = await fetch(`${BASE_URL}/post/singlepost/${id}`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  createPost: async (postData) => {
    const res = await fetch(`${BASE_URL}/post/createpost`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(postData),
    });
    return handleResponse(res);
  },

  updatePost: async (id, postData) => {
    const res = await fetch(`${BASE_URL}/post/edit/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(postData),
    });
    return handleResponse(res);
  },

  deletePost: async (id) => {
    const res = await fetch(`${BASE_URL}/post/delete/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  }
};
