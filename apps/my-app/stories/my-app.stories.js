import { html } from 'lit';
import '../src/my-app.js';

export default {
  title: 'MyApp',
  component: 'my-app',
  argTypes: {
    backgroundColor: { control: 'color' },
  },
};

function Template({ header, backgroundColor }) {
  return html`
    <my-app
      style="--my-app-background-color: ${backgroundColor || 'white'}"
      .header=${header}
    >
    </my-app>
  `;
}

export const App = Template.bind({});
App.args = {
  header: 'My app',
};
