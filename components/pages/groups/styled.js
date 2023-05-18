import styled from 'styled-components';

export const LinkTh = styled.th`
  cursor: pointer;
  text-decoration: underline;
`;

export const SelectContainer = styled.div`
    @media screen and (max-width: 660px) {
        display: block;
    }
`

export const NameContainer = styled.div`
.child-input {
    @media screen and (max-width: 440px) {
        min-width: auto;
    }
    @media screen and (min-width: 440px) {
        min-width: 300px
    }
    
}
`

export const MultiplyInputStyle = styled.div`
.rbt-input-wrapper .rbt .rbt-input-multi .form-control .rbt-input form-control-sm .rbt-token .rbt-token-removeable .close .btn-close .rbt-close .rbt-token-remove-button {
    display: inline;
`
