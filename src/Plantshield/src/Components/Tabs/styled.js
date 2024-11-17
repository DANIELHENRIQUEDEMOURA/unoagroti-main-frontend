import styled from "styled-components";
export const Container = styled.div`
  background-color: #ffffff;
  margin: 40px;
`;
export const titleContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin-top: 50px;
  font-weight: bold;
  color: #dacd51;
  font-size: 35px;
  text-align: center;
  @media screen and (max-width: 500px) {
    font-size: 20px;
  }
`;
export const listCultures = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 40px;
`;
export const noProds = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 40px;
  border: 1px solid #E8E8E8;
  border-radius: 5px;
  font-size: 25px;
  background-color: #5bc22a;
  color: #E8E8E8;
  font-weight: 700;
`;
