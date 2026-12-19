export const Stats = ({ stats }) => {
  return (
    <ul>
      {Object.entries(stats).map(([key, value]) => {
        return (
          <li key={key}>
            <h3>{key}</h3>
            <p>{value}</p>
          </li>
        );
      })}
    </ul>
  );
};
