import { useEffect, useState } from "react";
import axios from "axios";

function useBlogPosts() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const results = await axios("http://localhost:4000/posts");
        setPosts(results.data.data);
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    getPosts();
  }, []);

  return { posts, isLoading, isError };
}

export default useBlogPosts;
