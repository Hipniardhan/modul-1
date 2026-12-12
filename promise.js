const carts = ["kaos", "sepatu", "celana"];

function deleteItem() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (carts.length === 0)
        return reject("Cannot delete data. Carts already empty!");

      carts.pop();
      return resolve("Delete item success");
    }, 2000);
  });
}

function getItem() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (carts.length > 0) return resolve(carts);

      return reject("carts already empty!");
    }, 1000);
  });
}

deleteItem()
  .then((res) => {
    console.log(".then");
    console.log(res);
  })
  .then((res) => {
    console.log(".then getItem");
    console.log(res);
  })
  .catch((ree) => {
    console.log(".catch");
    console.log(err);
  });

//1. Riset tentang function 'fetch'
//2. Gunakan 'Fetch' untuk call ke URL API berikut :https://jsonplaceholder.typicode.com/posts
// fetch sendiri sudah memiliki base promise

fetch("https://jsonplaceholder.typicode.com/posts")
  .then((res) => {
    if (!res.ok) throw new Error("fetch failed");

    return res.json;
  })
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
