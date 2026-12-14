module.exports = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  transform: {
    '^.+\.(ts|tsx)$': 'ts-jest',
  },
  testEnvironment: 'node',
  rootDir: './',
  testRegex: '(/__tests__/.*|(\.|/)(test|spec))\.tsx?$',
  coverageDirectory: './coverage',
};