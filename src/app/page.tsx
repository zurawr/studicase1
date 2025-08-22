import Table from "../components/Table";

type User = {
  id: number;
  name: string;
  age: number;
};

const users: User[] = [
  { id: 1, name: "Azzura", age: 25 },
  { id: 2, name: "Budi", age: 30 },
];

export default function Page() {
  return (
    <div>
      <h1>Users Table</h1>
      <Table<User>
        data={users}
        renderRow={(user) => (
          <>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.age}</td>
          </>
        )}
      />
    </div>
  );
}
