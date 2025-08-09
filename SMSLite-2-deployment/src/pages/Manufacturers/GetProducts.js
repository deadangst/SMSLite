import { baseAxios } from "../../utils/config";

var products = [];
var loaded = false;

export default function GetProducts() {
  if (!loaded) {
    const api = "gateway/kywewrh4ti"; // ProductScanAPI

    baseAxios.post(api).then((result) => {
      let resultBody = result.data["body"];

      //console.log("resultBody: ",resultBody);

      let parsedBody = JSON.parse(resultBody);

      console.log("products: ", parsedBody.Items);

      products = parsedBody.Items;
      loaded = true;
    });
  }
  return products;
}
