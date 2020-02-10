# alkemi-analytics-api

> A restful API that monitors the Alkemi Network and delivers analytics for on-chain transactions, liquidity reserve creations, deposit amounts and token values over a time-series.

## About

This project uses [Feathers](http://feathersjs.com). An open source web framework for building modern real-time applications.

[API Blueprint](https://alkemi.docs.apiary.io/)

## Getting Started

Getting up and running is as easy as 1, 2, 3.

1. Make sure you have [NodeJS](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed.
2. Install your dependencies

``` shell
$ cd path/to/alkemi-analytics-api
$ npm install
```

3. Start your app

``` shell
$ npm start
```

## Testing

Simply run `npm test` and all your tests in the `test/` directory will be run.

## Scaffolding

Feathers has a powerful command line interface. Here are a few things it can do:

```
$ npm install -g @feathersjs/cli          # Install Feathers CLI

$ feathers generate service               # Generate a new Service
$ feathers generate hook                  # Generate a new Hook
$ feathers help                           # Show all commands
```

## Docker
``` shell
# build with docker
$ docker build -t alkemi-analytics-api .
```

``` shell
# run docker container
$ docker run -d -p 3030:3030 --name alkemi-analytics-api
```


## Help

For more information on all the things you can do with Feathers visit [docs.feathersjs.com](http://docs.feathersjs.com).
