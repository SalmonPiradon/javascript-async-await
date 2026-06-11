// Exercise #5
let getJohnProfile = () => {
  return new Promise(function (_, reject) {
    setTimeout(
      () =>
        reject({
          errorCode: 500,
          message: "👿 Failed to request data from server",
        }),
      2000
    );
  });
};
// Start coding here

async function showitem() {
  try {
    let item = await getJohnProfile();
    console.log(item);
  } catch (error) {
    console.log(error);
  }
}

showitem();