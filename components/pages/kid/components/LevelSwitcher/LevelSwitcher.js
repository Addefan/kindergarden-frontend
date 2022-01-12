import React from 'react';
import { ButtonGroup } from 'react-bootstrap';
import { LevelButton, Wrapper } from './styled';

const levelButtons = [
  {name: 0, label: 'Уровень 1'},
  {name: 1, label: 'Уровень 2'},
  {name: 2, label: 'Уровень 3'},
  // {name: 3, label: 'Все уровни'},
  {name: 'res', label: 'Результат'},
]

const LevelSwitcher = ({ activeLevel, setActiveLevel }) => (
  <Wrapper>
    <ButtonGroup aria-label="Basic example">
      {levelButtons.map(({name, label}) =>
        <LevelButton onClick={() => setActiveLevel(name)} isActive={activeLevel === name}>
          { label }
        </LevelButton>
      )}
    </ButtonGroup>
  </Wrapper>
);

export default LevelSwitcher;