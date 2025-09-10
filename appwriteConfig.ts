// appwriteConfig.ts
import { Client, Account, ID } from "appwrite";

const client = new Client();

client
  .setEndpoint("https://nyc.cloud.appwrite.io/v1") // your Appwrite endpoint (e.g. http://localhost/v1 or cloud endpoint)
  .setProject("68bf1c76002ae2de7624"); // your project ID

export const account = new Account(client);
export { ID };
