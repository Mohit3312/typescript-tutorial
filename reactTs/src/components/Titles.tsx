import { useFetch } from "../hooks/useFetch";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

function Titles() {
  const { data, loading, error } = useFetch<Todo[]>(
    "https://jsonplaceholder.typicode.com/todos",
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {data?.map((info) => (
        <p key={info.id}>{info.title}</p>
      ))}
    </div>
  );
}

export default Titles;
