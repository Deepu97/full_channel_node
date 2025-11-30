
// controllers/dynamicEntityController.js
const BaseResponse = require('../utils/BaseResponse');
const { isAuthorized } = require('../utils/utilities');
const { validateRequestFromJson } = require('../utils/requestValidators');
// const saveService = require('../services/saveService');

exports.save = async (req, res) => {
  const table = req.baseUrl.replace('/', '');
  const request = req.body;
  const headers = req.headers;

  if (!isAuthorized(table, 'save', headers)) {
    return res.json(new BaseResponse(false, 'NOT_AUTHORIZED'));
  }

  try {
    const validationResult = validateRequestFromJson(request, table);
    if (validationResult.error) {
      return res.json(new BaseResponse(true, 'BAD_REQUEST', request, validationResult.messages));
    }

    if (validationResult.uniqueChk) {
      for (const key in validationResult.uniqueChk) {
        const value = validationResult.uniqueChk[key];
        const isUnique = await dynamicService.getIsUnique(value, table, headers);
        if (!isUnique) {
          return res.json(new BaseResponse(true, 'BAD_REQUEST', request, `${value} Not Unique.`));
        }
      }
    }

    request.create_by_id = headers['user_id'];
    request.update_by_id = headers['user_id'];

    const response = await dynamicService.save(table, request);
    if (!response) return res.json(new BaseResponse(false, 'ERROR_SAVE_REQUEST'));

    res.json(new BaseResponse(response));
  } catch (err) {
    console.error(err);
    res.json(new BaseResponse(true, 'SERVER_ERROR', request, err.message));
  }
};

exports.saveAll = async (req, res) => {
  const table = req.baseUrl.replace('/', '');
  const headers = req.headers;
  if (!isAuthorized(table, 'save', headers)) {
    return res.json(new BaseResponse(false, 'NOT_AUTHORIZED'));
  }

  try {
    const data = req.body.map(item => ({
      ...item,
      create_by_id: headers['user_id'],
      update_by_id: headers['user_id']
    }));

    const response = await dynamicService.saveAll(table, data);
    if (!response) return res.json(new BaseResponse(false, 'ERROR_SAVEALL_REQUEST'));

    res.json(new BaseResponse(response));
  } catch (err) {
    res.json(new BaseResponse(true, 'SERVER_ERROR', req.body, err.message));
  }
};

exports.draft = async (req, res) => {
  const table = req.baseUrl.replace('/', '');
  const headers = req.headers;
  const request = req.body;

  if (!isAuthorized(table, 'draft', headers)) {
    return res.json(new BaseResponse(false, 'NOT_AUTHORIZED'));
  }

  try {
    request.status = 'draft';
    request.create_by_id = headers['user_id'];
    request.update_by_id = headers['user_id'];

    const response = await dynamicService.save(table, request);
    if (!response) return res.json(new BaseResponse(false, 'ERROR_DRAFT_REQUEST'));

    res.json(new BaseResponse(response));
  } catch (err) {
    res.json(new BaseResponse(true, 'SERVER_ERROR', request, err.message));
  }
};

exports.patch = async (req, res) => {
  const table = req.baseUrl.replace('/', '');
  const request = req.body;
  const headers = req.headers;
  const id = req.params.id;

  if (!isAuthorized(table, 'update', headers)) {
    return res.json(new BaseResponse(false, 'NOT_AUTHORIZED'));
  }

  try {
    request.update_by_id = headers['user_id'];
    const response = await dynamicService.update(table, id, request);
    if (!response) return res.json(new BaseResponse(false, 'ERROR_UPDATE_REQUEST'));

    res.json(new BaseResponse(response));
  } catch (err) {
    res.json(new BaseResponse(true, 'SERVER_ERROR', request, err.message));
  }
};

exports.approve = async (req, res) => {
  const table = req.baseUrl.replace('/', '');
  const { id } = req.params;
  const headers = req.headers;

  if (!isAuthorized(table, 'approve', headers)) {
    return res.json(new BaseResponse(false, 'NOT_AUTHORIZED'));
  }

  try {
    const response = await dynamicService.updateStatus(table, id, 'approved', headers['user_id']);
    res.json(new BaseResponse(response));
  } catch (err) {
    res.json(new BaseResponse(true, 'SERVER_ERROR', {}, err.message));
  }
};

exports.decline = async (req, res) => {
  const table = req.baseUrl.replace('/', '');
  const { id } = req.params;
  const headers = req.headers;

  if (!isAuthorized(table, 'decline', headers)) {
    return res.json(new BaseResponse(false, 'NOT_AUTHORIZED'));
  }

  try {
    const response = await dynamicService.updateStatus(table, id, 'declined', headers['user_id']);
    res.json(new BaseResponse(response));
  } catch (err) {
    res.json(new BaseResponse(true, 'SERVER_ERROR', {}, err.message));
  }
};

exports.remove = async (req, res) => {
  const table = req.baseUrl.replace('/', '');
  const { id } = req.params;
  const headers = req.headers;

  if (!isAuthorized(table, 'delete', headers)) {
    return res.json(new BaseResponse(false, 'NOT_AUTHORIZED'));
  }

  try {
    const response = await dynamicService.delete(table, id);
    if (!response) {
      return res.json(new BaseResponse(true, 'DELETE_FAILED', null, `No record found for id ${id}`));
    }

    res.json(new BaseResponse(true, 'OK', response));
  } catch (err) {
    res.json(new BaseResponse(true, 'SERVER_ERROR', {}, err.message));
  }
};

exports.getById = async (req, res) => {
  const table = req.baseUrl.replace('/', '');
  const { id } = req.params;
  const headers = req.headers;

  if (!isAuthorized(table, 'view', headers)) {
    return res.json(new BaseResponse(false, 'NOT_AUTHORIZED'));
  }

  try {
    const response = await dynamicService.getById(table, id);
    res.json(new BaseResponse(response));
  } catch (err) {
    res.json(new BaseResponse(true, 'SERVER_ERROR', {}, err.message));
  }
};

exports.getAll = async (req, res) => {
  const table = req.baseUrl.replace('/', '');
  const headers = req.headers;

  if (!isAuthorized(table, 'view', headers)) {
    return res.json(new BaseResponse(false, 'NOT_AUTHORIZED'));
  }

  try {
    const response = await dynamicService.getAll(table);
    res.json(new BaseResponse(response));
  } catch (err) {
    res.json(new BaseResponse(true, 'SERVER_ERROR', {}, err.message));
  }
};

exports.filter = async (req, res) => {
  const table = req.baseUrl.replace('/', '');
  const headers = req.headers;
  const filterRequest = req.body;

  if (!isAuthorized(table, 'view', headers)) {
    return res.json(new BaseResponse(false, 'NOT_AUTHORIZED'));
  }

  try {
    const response = await dynamicService.filter(table, filterRequest);
    res.json(new BaseResponse(response));
  } catch (err) {
    res.json(new BaseResponse(true, 'SERVER_ERROR', filterRequest, err.message));
  }
};
