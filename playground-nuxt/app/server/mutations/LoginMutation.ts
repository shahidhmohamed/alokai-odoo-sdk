import { gql } from '@apollo/client/core';
import { partnerFragment } from '../queries/fragments';

export default gql`
mutation($email: String!, $password: String!) {
  login(email: $email, password: $password) {
    user {
      id
      name
      email
      ${partnerFragment}
    }
  }
}`;
