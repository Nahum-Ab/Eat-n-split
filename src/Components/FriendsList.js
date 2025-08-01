import Friend from "./Friend";

export default function FriendsList({ friends, onSlection, selected }) {
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          onSlection={onSlection}
          selected={selected}
        />
      ))}
    </ul>
  );
}
