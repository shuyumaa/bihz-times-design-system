/**
 * Sample content for the style guide.
 *
 * Every story, film, name and time here is synthetic: written to show the system,
 * not reported. Members replace it with real work. Never ship a sample as news.
 */
import type {ScheduleItem} from '../brand/Schedule';

export const SAMPLE_NOTE = 'Sample content. Written to show the system, not reported.';

export const stories = {
  lead: {
    headline: 'Film club turns the library into a screening room for one night',
    deck: 'Forty chairs, one borrowed projector and a bedsheet screen: how the club staged its first premiere, and what it learned about sound.',
    byline: {credit: 'By the News Desk', date: 'Dec. 14, 2026', dateTime: '2026-12-14', length: '5 min read'},
  },
  second: {
    headline: 'Cafeteria line moves faster after students redraw the map',
    deck: 'A math class timed every queue for a week, then moved the drinks fridge to the end of the line.',
    byline: {credit: 'By the Features Desk', date: 'Dec. 12, 2026', dateTime: '2026-12-12'},
  },
  third: {
    headline: 'What the robotics team learned from losing',
    deck: 'Three matches, one broken axle and a notebook full of fixes.',
    byline: {credit: 'By the Sports Desk', date: 'Dec. 11, 2026', dateTime: '2026-12-11'},
  },
  briefs: [
    {headline: 'Winter concert tickets go on sale Monday', deck: 'Seats are free, but you need a ticket to get in.'},
    {headline: 'Library extends hours during exam week', deck: 'Open until 6 p.m., Monday to Thursday.'},
    {headline: 'Yearbook photos: last call is Friday', deck: 'Retakes happen in the gym foyer.'},
  ],
};

export const films = [
  {title: 'The Long Hallway', runtime: '6:40', reel: 'Reel 1', logline: 'A documentary about the four minutes between classes.'},
  {title: 'Lost & Found', runtime: '3:15', reel: 'Reel 2', logline: 'Every object in the lost-property box has an owner. We found three.'},
  {title: 'Night Bus', runtime: '9:02', reel: 'Reel 3', logline: 'A short drama shot in one take on the late activity bus.'},
];

export const asa: ScheduleItem[] = [
  {time: '15:30', activity: 'Film Club: edit night', place: 'Media Lab'},
  {time: '15:30', activity: 'Debate Society', place: 'Room 112', isNow: true},
  {time: '15:40', activity: 'Robotics build session', place: 'Workshop', change: 'Moved to Room 204 today'},
  {time: '16:00', activity: 'Choir rehearsal', place: 'Auditorium'},
  {time: '16:15', activity: 'BIHZ Times news meeting', place: 'Library, back table'},
  {time: '16:30', activity: 'Basketball, junior varsity', place: 'Gym'},
];

export const tickerItems = [
  'Winter concert tickets go on sale Monday',
  'Robotics build session moves to Room 204 today',
  'Film club premiere: The Long Hallway, Friday after school',
  'Library open until 6 p.m. during exam week',
  'Yearbook photo retakes end Friday',
];
