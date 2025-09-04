import { useReducer } from 'react';
import './App.css';
import { Feedback } from './components/Feedback/Feedback';
import { Section } from './components/Section/Section';
import { Statistics } from './components/Statistics/Statistics';
import { Notification } from './components/Notification/Notification';
import { initialState, reducer } from './components/reducers/reducer';

export const App = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleClick = ({ target: { name } }) => {
    dispatch({
      type: 'increment',
      payload: name,
    });
  };

  const countTotalFeedback = () => {
    return Object.values(state).reduce((acc, item) => acc + item, 0);
  };

  const countPositiveFeedbackPercentage = () => {
    const totalFeedback = countTotalFeedback();
    const { good } = state;

    if (totalFeedback === 0) {
      return 0;
    }
    return Math.round((good * 100) / totalFeedback);
  };

  const totalFeedback = countTotalFeedback();
  const positiveFeedback = countPositiveFeedbackPercentage();

  return (
    <>
      <Section title="Please leave feedback">
        <Feedback option={Object.keys(state)} handleClick={handleClick} />
      </Section>
      <Section title="Statistics">
        {totalFeedback ? (
          <Statistics
            option={state}
            totalFeedback={totalFeedback}
            positiveFeedback={positiveFeedback}
          />
        ) : (
          <Notification message="There is no feedback" />
        )}
      </Section>
    </>
  );
};
