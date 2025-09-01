import './App.css';

import styled from 'styled-components';

const Div = styled.div`
    text-align: center;
`;

export const App = () => {
    return (
        <>
            <h1>Блог</h1>
            <Div>
                123
                <i className="fa fa-camera-retro"></i>
            </Div>
        </>
    );
};
