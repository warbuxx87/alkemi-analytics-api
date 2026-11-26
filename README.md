# Alkemi Analytics API

> Feathers.js REST and real-time API that tracks Alkemi Network on-chain activity as time series: deposits, reserves and token values.

<p>
<img src="https://img.shields.io/badge/Feathers-333333?style=flat-square&logo=feathersjs&logoColor=white" alt="Feathers" />
<img src="https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
<img src="https://img.shields.io/badge/Socket.IO-010101?style=flat-square&logo=socketdotio&logoColor=white" alt="Socket.IO" />
<img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker" />
</p>

**About this repo:** Built by me in 2020. The API contract is in API Blueprint and is tested with Dredd. The original README follows.

---

<details open>
<summary><b>Original README</b></summary>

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


</details>
