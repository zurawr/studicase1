type TableProps<T> = {
  data: T[];
  renderRow: (item: T, index: number) => React.ReactNode;
};

export default function Table<T>({ data, renderRow }: TableProps<T>) {
  return (
    <table>
      <tbody>
        {data.map((item, index) => (
          <tr key={index}>{renderRow(item, index)}</tr>
        ))}
      </tbody>
    </table>
  );
}
