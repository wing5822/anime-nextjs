import { ApolloClient, InMemoryCache } from '@apollo/client';
import { httpLink } from './apollo-link';

const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: httpLink,
  });

  export default client;
