async function fetchData(url) {
  try {
    const response = await fetch(url); //await is needed to tell the compiler to wait for the return of the promise and also helps it unpack this promise
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Couldn't fetch data: ${error.message}`);
    return null;
  }
}

function formatResult(data) {
  if (data === null) return `Sorry, could not load data`;
  return `Task: ${data.title} (Completed: ${data.completed})`;
}

function waitASecond() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Done Waiting!"), 1000);
  });
}

async function main() {
  console.log("Loading...");
  await waitASecond();

  console.time("test");
  const data1 = await fetchData("https://jsonplaceholder.typicode.com/todos/1");
  const data2 = await fetchData("https://jsonplaceholder.typicode.com/todos/2");

  console.timeEnd("test");
  console.log(formatResult(data1));
  console.log(formatResult(data2));

  console.time("test2");
  const [first, second] = await Promise.all([
    fetchData("https://jsonplaceholder.typicode.com/todos/1"),
    fetchData("https://jsonplaceholder.typicode.com/todos/2"),
  ]);

  console.timeEnd("test2");
  console.log(formatResult(data1));
  console.log(formatResult(data2));

  //Promise.all is faster because it performs the fetches in parallel instead of sequentially.
}

main();
