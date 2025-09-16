const chats = [
  {
    id: 1,
    name: "Alice",
    lastMessage: "See you tomorrow!",
    time: "10:30 AM",
    messages: [
      { sender: "Alice", text: "Hey, are you free tomorrow?" },
      { sender: "You", text: "Yes, let’s meet at 5 PM." },
      { sender: "Alice", text: "Perfect! See you tomorrow!" },
    ],
  },
  {
    id: 2,
    name: "Bob",
    lastMessage: "Don't forget the meeting",
    time: "Yesterday",
    messages: [
      { sender: "Bob", text: "Reminder: client meeting at 11 AM tomorrow." },
      { sender: "You", text: "Got it, I’ll be there." },
      { sender: "Bob", text: "Don’t forget the presentation slides." },
    ],
  },
  {
    id: 3,
    name: "Charlie",
    lastMessage: "Great job on the report!",
    time: "2 days ago",
    messages: [
      { sender: "Charlie", text: "I read your report." },
      { sender: "You", text: "Hope it was useful!" },
      { sender: "Charlie", text: "Great job, very detailed!" },
    ],
  },
  {
    id: 4,
    name: "Diana",
    lastMessage: "Let’s catch up this weekend!",
    time: "3 days ago",
    messages: [
      { sender: "Diana", text: "It’s been a while!" },
      { sender: "You", text: "Yes, we should catch up soon." },
      { sender: "Diana", text: "How about this weekend?" },
    ],
  },
  {
    id: 5,
    name: "Ethan",
    lastMessage: "I’ll send the files shortly.",
    time: "5:45 PM",
    messages: [
      { sender: "Ethan", text: "Did you receive the files?" },
      { sender: "You", text: "Not yet, could you resend?" },
      { sender: "Ethan", text: "Sure, I’ll send them shortly." },
    ],
  },
  {
    id: 6,
    name: "Fiona",
    lastMessage: "Thanks for your help earlier 😊",
    time: "Monday",
    messages: [
      { sender: "Fiona", text: "Hey, can you explain the API bug?" },
      { sender: "You", text: "Yes, it was due to a missing token." },
      { sender: "Fiona", text: "Ah, thanks for your help 😊" },
    ],
  },
  {
    id: 7,
    name: "George",
    lastMessage: "We need to finalize the design.",
    time: "Sunday",
    messages: [
      { sender: "George", text: "Have you checked the new design mockups?" },
      { sender: "You", text: "Yes, they look great but need minor changes." },
      { sender: "George", text: "Cool, we need to finalize by Wednesday." },
    ],
  },
  {
    id: 8,
    name: "Hannah",
    lastMessage: "Happy Birthday! 🎉",
    time: "Last week",
    messages: [
      { sender: "Hannah", text: "Hey, Happy Birthday! 🎉" },
      { sender: "You", text: "Thank you so much! 🥳" },
      { sender: "Hannah", text: "Hope you had a wonderful day." },
    ],
  },
  {
    id: 9,
    name: "Ivan",
    lastMessage: "Can you review my code?",
    time: "Last week",
    messages: [
      { sender: "Ivan", text: "I pushed my code to GitHub." },
      { sender: "You", text: "Great, I’ll review it today." },
      { sender: "Ivan", text: "Thanks, let me know your feedback." },
    ],
  },
  {
    id: 10,
    name: "Jasmine",
    lastMessage: "I’m traveling tomorrow ✈️",
    time: "2 weeks ago",
    messages: [
      { sender: "Jasmine", text: "Hey, I’ll be traveling tomorrow ✈️" },
      { sender: "You", text: "Safe journey! Where to?" },
      { sender: "Jasmine", text: "Going to Singapore for a week." },
    ],
  },
];

export default chats;
