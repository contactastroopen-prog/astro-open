import {
  Client,
  Environment,
  OrdersController,
} from "@paypal/paypal-server-sdk";

const client = new Client({
  clientCredentialsAuthCredentials: {
    oAuthClientId: process.env.PAYPAL_CLIENT_ID!,
    oAuthClientSecret: process.env.PAYPAL_CLIENT_SECRET!,
  },
  environment:
    process.env.PAYPAL_ENVIRONMENT === "live"
      ? Environment.Production
      : Environment.Sandbox,
});

export const ordersController = new OrdersController(client);


