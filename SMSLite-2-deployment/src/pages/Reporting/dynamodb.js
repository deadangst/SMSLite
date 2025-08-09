import { baseAxios } from "../../utils/config";

export default function get_transactions() {
  {
    const api = "gateway/ixinslynhh";

    return baseAxios
      .post(api)
      .then((response) => {
        console.log(response);
      })
      .catch((error) => {
        console.log(error);
      });
  }
}
