async function getPosts() {
    try {
        const res = await fetch ('https://jsonplaceholder.typicode.com/posts')

        if (!res.ok) throw new Error('fetch failed')

        const data = await res.json()
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

getPosts()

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

async function Main() {
    try {
        const res = await deleteItem
        console.log(res)
        const res1 = await deleteItem
        console.log(res1)
        const res2 = await deleteItem
        console.log(res2)
        const res3 = await deleteItem
        console.log(res3)
    } catch (error) {
        console.log('>>>>')
        console.log(error)
    }
}

Main()