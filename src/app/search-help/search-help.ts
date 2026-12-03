import { Component } from '@angular/core';

type Example = { query: string; result: string };

/** What the task name search understands, with an example of each. The Help dialog and the search field show it. */
@Component({
  selector: 'search-help',
  templateUrl: './search-help.html',
  styleUrl: './search-help.scss',
})
export class SearchHelpComponent {
  private examples: Example[] = [
    { query: 'stndup', result: 'Typos are fine: finds “Standup”' },
    { query: 'bug-42', result: 'When names contain the text, only those show' },
    { query: "'call", result: 'Contains “call”, no typos' },
    { query: '^plan', result: 'Starts with “plan”' },
    { query: 'notes$', result: 'Ends with “notes”' },
    { query: '!standup', result: 'Leaves out “standup”' },
    { query: 'email | call', result: 'Either word' },
  ];
}
