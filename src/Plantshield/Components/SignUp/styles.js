import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 10px;
  height: 100vh;
  .input {
    outline: none;
    border-radius: 5px;
    font-size: 16px;
    background-color: #fff;
  }
`;

export const Content = styled.div`
  gap: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  width: 100%;
  box-shadow: 0 1px 2px #0003;
  background-color: white;
  max-width: 350px;
  padding: 20px;
  border-radius: 5px;
  input {
    width: 100%;
    height: 48px;
    box-sizing: border-box;
    border: 1px solid #f1f1f1;
  }
  button {
    width: 100%;
    height: 48px;
    box-sizing: border-box;
    border: none;
    color: #f1f1f1;
    background-color: #5BC22A;
  }
`;

export const Label = styled.label`
  font-size: 18px;
  font-weight: 600;
  color: #676767;
`;

export const LabelSignup = styled.label`
  font-size: 16px;
  color: #676767;
`;

export const labelError = styled.label`
  font-size: 14px;
  color: red;
`;

export const Strong = styled.strong`
  cursor: pointer;

  a {
    text-decoration: none;
    color: #676767;
  }
`;
