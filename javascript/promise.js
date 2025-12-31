var prom
ise = new Promise((resolve, reject) => {
  var success = true;
  var year = 10;
  if (success && year === 10) {
    resolve("LIC was beneficial");
  } else {
    reject("LIC wasn't beneficial");
  }
});
promise
  .then((resResponse) => {
    console.log(resResponse);
  })
  .catch((rejResponse) => {
    console.log(rejResponse);
  });
