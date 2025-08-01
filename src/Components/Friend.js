import Button from "./Button";

export default function Friend({ friend, onSlection, selected }) {
  const isSlected = selected?.id === friend.id;

  return (
    <li className={isSlected ? "selected" : ""}>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>
      <p
        className={
          friend.balance < 0 ? "red" : friend.balance > 0 ? "green" : ""
        }
      >
        {friend.balance < 0
          ? `You owe ${friend.name} ${Math.abs(friend.balance)}$`
          : friend.balance > 0
          ? `${friend.name} owes you ${friend.balance}$`
          : `You and ${friend.name} are even.`}
      </p>

      <Button onClick={() => onSlection(friend)}>
        {isSlected ? "Close" : "Select"}
      </Button>
    </li>
  );
}
