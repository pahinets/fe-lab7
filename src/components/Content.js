import React from 'react';

const palettes = {
  heading: [
    undefined,
    { backgroundColor: '#1e3a8a', color: '#ffffff' },
    { backgroundColor: '#fde047', color: '#111827' },
  ],
  list: [
    undefined,
    { backgroundColor: '#065f46', color: '#ecfdf5' },
    { backgroundColor: '#fbcfe8', color: '#1f2937' },
  ],
};

class Content extends React.Component {
  state = { heading: 0, list: 0 };

  toggle = (field) => {
    this.setState((previous) => ({
      [field]: previous[field] === 1 ? 2 : 1,
    }));
  };

  handleKeyDown = (event, field) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.toggle(field);
    }
  };

  render() {
    return (
      <>
        <h3 id="fourth-element" className="clickable"
          role="button" tabIndex={0}
          style={palettes.heading[this.state.heading]}
          onClick={() => this.toggle('heading')}
          onKeyDown={(event) => this.handleKeyDown(event, 'heading')}>
          Хобі:
        </h3>
        <ul className="fifth-element clickable"
          role="button" tabIndex={0}
          aria-label="Перемкнути кольори списку хобі"
          style={palettes.list[this.state.list]}
          onClick={() => this.toggle('list')}
          onKeyDown={(event) => this.handleKeyDown(event, 'list')}>
          <li>Програмування та комп'ютерна інженерія</li>
          <li>Локалізація відеоігор та переклад манґи</li>
          <li>Тренування в тренажерному залі</li>
          <li>Комп'ютерні ігри та музика у форматі FLAC</li>
        </ul>
        <h3>Улюблені фільми та серіали:</h3>
        <ol>
          <li>«Початок» (Inception), 2010</li>
          <li>«Інтерстеллар» (Interstellar), 2014</li>
          <li>«Джанґо вільний» (Django Unchained), 2012</li>
        </ol>
        <p>
          <strong>Львів</strong> — місто на заході України,
          національно-культурний та освітньо-науковий осередок країни,
          великий промисловий центр і транспортний вузол, вважається
          столицею Галичини та центром Західної України.
          Історичний центр Львова занесено до списку Світової спадщини ЮНЕСКО.
        </p>
      </>
    );
  }
}

export default Content;
