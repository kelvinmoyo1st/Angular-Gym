const account = {
  owner: "Gouno",
  balance: 9999999,
  currency: "ZIG"
};

console.log(Object.keys(account));
console.log(Object.keys(account).length);

for (const key of Object.keys(account)) {
  console.log(`${key} --> ${account[key]}`);
}