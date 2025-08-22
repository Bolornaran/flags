const Page = async () => {
  const response = await fetch(
    "https://restcountries.com/v3.1/independent?status=true",
    {
      method: "GET",
    }
  );
  const data = await response.json();
  console.log(data[0]);
};
export default Page;
