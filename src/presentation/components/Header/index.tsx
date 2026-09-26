import { StyledContainer, StyledRow } from "./styles";

export function Header() {

    return (
        <StyledContainer>
            <StyledRow>
                <a>Início</a>
                <a>Galeria</a>
                <a>Sobre</a>
                <a>Contato</a>
            </StyledRow>
            <StyledRow>
                <a>Todas</a>
                <a>Aves</a>
                <a>Flora</a>
                <a>Mamíferos</a>
                <a>Macro</a>
                <a>Arquitetura</a>
            </StyledRow>
        </StyledContainer>       
    )
}